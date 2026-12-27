import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ContentBlocks from "@/components/detail/ContentBlocks";
import DetailSidebar from "@/components/detail/DetailSidebar";
import Gallery from "@/components/detail/Gallery";
import { integrationDetails } from "@/data/integrationDetails";
import { integrations } from "@/data/integrations";

// Only slugs with content are built. Any other slug hits notFound() below.
// (dynamicParams = false is not allowed with cacheComponents, which is on.)
export function generateStaticParams() {
  return Object.keys(integrationDetails).map((slug) => ({ slug }));
}

function getPageData(slug: string) {
  const integration = integrations.find((item) => item.slug === slug);
  const detail = integrationDetails[slug];
  return integration && detail ? { integration, detail } : null;
}

export async function generateMetadata({ params }: PageProps<"/integrations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = getPageData(slug);
  return data ? { title: `${data.integration.name} integration – Linear` } : {};
}

export default async function IntegrationPage({ params }: PageProps<"/integrations/[slug]">) {
  const { slug } = await params;
  const data = getPageData(slug);
  if (!data) notFound();
  const { integration, detail } = data;

  return (
    <main className="flex-1 pt-detail-top pb-page-bottom">
      <div className="mx-auto w-full max-w-detail px-detail-pad">
        <div className="flex flex-col gap-intro-gap border-b border-divider pb-detail-divider-above-sm md:pb-detail-divider">
          <Breadcrumb items={[{ label: "Integrations", href: "/" }, { label: integration.name }]} />
          {/* Full width + balance: short titles stay on 1 line, longer ones
              wrap into even lines (2 lines ~half width, 3 lines ~3/4). */}
          <h1 className="text-detail-title font-medium text-balance">{integration.description}</h1>
        </div>

        {/* Below md: one column, sidebar first. From md: main left, sticky sidebar right. */}
        <div className="flex flex-col gap-detail-section-sm pt-detail-divider-below-sm md:flex-row md:pt-detail-divider md:items-start md:gap-detail-col-gap">
          <aside className="md:sticky md:top-sticky-top md:order-last md:w-sidebar md:shrink-0">
            <DetailSidebar name={integration.name} logo={detail.logo} sidebar={detail.sidebar} />
          </aside>

          <div className="flex min-w-0 flex-1 flex-col gap-detail-section md:max-w-detail-main">
            <Gallery images={detail.images} />
            <ContentBlocks blocks={detail.blocks} />
          </div>
        </div>
      </div>
    </main>
  );
}
