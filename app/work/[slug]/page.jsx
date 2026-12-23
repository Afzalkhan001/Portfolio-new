import { notFound } from "next/navigation";
import Case from "@/components/Case";
import { featuredProjects, getProject } from "@/lib/data";

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.name} | Afzal Khan`, description: p.summary };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.featured) notFound();
  const at = featuredProjects.findIndex((x) => x.slug === slug);
  return <Case p={p} next={featuredProjects[(at + 1) % featuredProjects.length]} />;
}
