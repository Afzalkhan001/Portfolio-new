import Work from "@/components/Work";

export const metadata = {
  title: "Work — Afzal Khan",
  description:
    "AI products in production: a newsletter agent reaching ~5,000 subscribers, a WhatsApp fact-checker, an AI newsroom, an autonomous video editor, and open-source AI security tools.",
};

export default function WorkPage() {
  return (
    <main className="relative pt-28">
      <Work />
    </main>
  );
}
