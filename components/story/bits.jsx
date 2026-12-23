"use client";

/* A headline whose words rise into place one after another. */
export function Rise({ as: Tag = "h2", className = "", children, ...rest }) {
  const words = String(children).split(" ");
  return (
    <Tag className={`rise ${className}`} {...rest}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i }}>
          <span>{w}</span>
        </span>
      )).reduce((all, el, i) => (i ? [...all, " ", el] : [el]), [])}
    </Tag>
  );
}

export function Fade({ as: Tag = "div", i = 0, className = "", children, ...rest }) {
  return (
    <Tag className={`fade ${className}`} style={{ "--i": i }} {...rest}>
      {children}
    </Tag>
  );
}
