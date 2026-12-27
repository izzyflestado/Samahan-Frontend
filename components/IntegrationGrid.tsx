import IntegrationCard from "@/components/IntegrationCard";
import { integrations } from "@/data/integrations";

// Layout only: 1 column on phones, 2 on tablet, 3 on desktop.
export default function IntegrationGrid() {
  return (
    <div className="px-page pt-grid-top pb-page-bottom">
      <ul className="mx-auto grid w-full max-w-grid grid-cols-1 gap-grid-gap md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <IntegrationCard key={integration.slug} {...integration} />
        ))}
      </ul>
    </div>
  );
}
