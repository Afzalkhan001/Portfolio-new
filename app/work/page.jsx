import WorkList from "@/components/WorkList";
import { featuredProjects, projects } from "@/lib/data";

export const metadata = {
  title: "Work | Afzal Khan",
  description:
    "AI products in production: a newsletter agent reaching ~5,000 subscribers, a WhatsApp fact-checker, an AI newsroom, an autonomous video editor, and open-source AI security tools.",
};

export default function WorkPage() {
  return (
    <main>
      <WorkList
        main={featuredProjects.slice(0, 6)}
        more={featuredProjects.slice(6)}
        small={projects.filter((p) => !p.featured)}
      />
    </main>
  );
}
