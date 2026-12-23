export const SKY_VERT = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }
`;

/* Sky, sun, ridge, city, windows and the lake with its reflections. */
export const SKY_FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uHorizon, uWindows, uShift, uScale, uSeed;
uniform vec3 uTop, uMid, uLow, uSunC, uFar, uNear, uWater;
uniform vec3 uSun;      // x, y, radius in units
uniform vec2 uLook;     // cursor parallax
uniform sampler2D uCity;
const float CW = 30.0;
const float CH = 3.2;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 skyAt(vec2 p) {
  float t = clamp((p.y - uHorizon) / (5.0 - uHorizon), 0.0, 1.0);
  vec3 c = mix(uLow, uMid, smoothstep(0.0, 0.46, t));
  c = mix(c, uTop, smoothstep(0.3, 1.0, t));
  float d = length(p - uSun.xy);
  float near = 1.0 - smoothstep(-0.5, 4.5, uSun.y - uHorizon);
  c = mix(c, mix(uLow, uSunC, 0.25), 0.55 * exp(-d * d * 0.09) * near);
  c = mix(c, mix(c, uSunC, 0.5), 0.34 * exp(-max(d - uSun.z, 0.0) * 1.5));
  return c;
}

vec4 cityAt(vec2 p, float slide) {
  vec2 uv = vec2((p.x - uShift + slide) / (CW * uScale) + 0.5, 1.0 - (p.y - uHorizon) / (CH * uScale));
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  return texture2D(uCity, uv);
}

vec3 scene(vec2 p, float px) {
  vec3 c = skyAt(p);
  float d = length(p - uSun.xy);
  c = mix(c, uSunC, 1.0 - smoothstep(uSun.z - px, uSun.z + px, d));
  float hgt = clamp((p.y - uHorizon) / 1.7, 0.0, 1.0);
  float far = cityAt(p, uLook.x * 0.10 + uShift * 0.35).b;
  c = mix(c, mix(mix(uFar, uLow, 0.42), uFar, hgt), far * 0.92);
  vec4 n = cityAt(p, uLook.x * 0.24);
  c = mix(c, mix(mix(uNear, uLow, 0.13), uNear, smoothstep(0.0, 0.5, hgt)), n.r);
  float id = n.g / max(n.a, 0.001);
  float lit = n.a * smoothstep(id - 0.06, id + 0.02, uWindows * 1.1) * step(0.001, uWindows);
  c = mix(c, vec3(1.0, 0.8, 0.48), lit);
  return c;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (gl_FragCoord.xy / uRes - 0.5) * vec2(10.0 * aspect, 10.0);
  float px = 10.0 / uRes.y;
  vec3 c;
  if (p.y >= uHorizon) {
    c = scene(p, px);
  } else {
    float dep = uHorizon - p.y;
    float wob = sin(p.y * 31.0 + uTime * 1.1) * 0.5 + sin(p.y * 67.0 - uTime * 1.7 + p.x * 0.7) * 0.5;
    vec2 m = vec2(p.x + wob * (0.018 + dep * 0.05), uHorizon + dep * 1.12 + 0.01);
    vec3 r = scene(m, px * 3.0);
    c = mix(r, uWater, 0.42 + 0.2 * smoothstep(0.0, 1.6, dep));
    c *= 0.97;
    // the sun's path across the water
    float up = clamp(uSun.y + uSun.z - uHorizon, 0.0, 1.0);
    float w = uSun.z * 0.55 + dep * 0.34;
    float band = 0.5 + 0.5 * sin(p.y * 46.0 - uTime * 1.4 + sin(p.x * 3.0 + uTime) * 1.6);
    float path = (1.0 - smoothstep(0.0, w, abs(p.x - uSun.x + wob * 0.05))) * smoothstep(0.35, 0.95, band);
    c = mix(c, mix(uSunC, uLow, 0.25), path * 0.62 * up);
    // a thin bright shoreline
    c = mix(c, uLow, 0.35 * exp(-dep * 42.0));
  }
  c += (hash(gl_FragCoord.xy + uSeed) - 0.5) * 0.022;
  gl_FragColor = vec4(c, 1.0);
}
`;

export const DOT_VERT = /* glsl */ `
attribute vec3 aState;   // lit, tint, radius
attribute float aSeed;
uniform float uTime, uPx, uTwinkle, uDim;
uniform vec3 uSun;
varying float vLit, vTint, vAlpha, vGlint, vSoft;
void main() {
  vec3 p = position;
  float idle = 1.0 - aState.x;
  // ripples run across the lake; dots swell on the crests
  float rip = sin(p.x * 1.15 + p.y * 5.0 - uTime * 0.9) * 0.6 + sin(p.x * -0.7 + p.y * 9.0 - uTime * 1.3) * 0.4;
  p.y += idle * 0.02 * rip;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = aState.z * 2.0 * uPx * (22.0 / -mv.z) * mix(1.0, 0.62 + 0.5 * rip, idle);
  float shown = max(s, 1.35);
  gl_PointSize = shown + 1.0;
  vSoft = 1.0 / (shown + 1.0);
  vAlpha = min(1.0, (s * s) / (shown * shown) + 0.12);
  vAlpha *= mix(1.0, clamp(0.97 + position.z * 0.2, 0.2, 1.0) * uDim, aState.x);
  vAlpha *= 1.0 - uTwinkle * 0.6 * (0.5 + 0.5 * sin(uTime * (0.6 + aSeed * 2.2) + aSeed * 40.0));
  float g = (p.x - uSun.x) / (0.5 + uSun.z * 0.8);
  vGlint = exp(-g * g) * (0.5 + 0.5 * rip);
  vLit = aState.x;
  vTint = aState.y;
}
`;

export const DOT_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uA, uB, uC, uLakeDot, uGlint;
uniform float uLakeAlpha;
varying float vLit, vTint, vAlpha, vGlint, vSoft;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = 1.0 - smoothstep(0.5 - vSoft * 1.5, 0.5, d);
  if (a < 0.01) discard;
  vec3 lit = vTint < 0.5 ? mix(uA, uB, vTint * 2.0) : mix(uB, uC, vTint * 2.0 - 1.0);
  float gl = clamp(vGlint, 0.0, 1.0);
  vec3 lake = mix(uLakeDot, uGlint, gl);
  float la = mix(uLakeAlpha, 0.95, gl);
  gl_FragColor = vec4(mix(lake, lit, vLit), a * vAlpha * mix(la, 1.0, vLit));
}
`;
