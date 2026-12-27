import IntegrationGrid from "@/components/IntegrationGrid";
import PageIntro from "@/components/PageIntro";

export default function Home() {
  return (
    <main className="flex-1">
      <PageIntro />
      <IntegrationGrid />
    </main>
  );
}
