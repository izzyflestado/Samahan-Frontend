import Image from "next/image";
import type { IntegrationDetail, SidebarLink } from "@/data/integrationDetails";

type Props = { name: string; logo: string; sidebar: IntegrationDetail["sidebar"] };

function ExternalLink({ label, href }: SidebarLink) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-sm text-muted transition-colors hover:text-foreground"
    >
      {label}
    </a>
  );
}

// Name, "By Linear", facts and the Add to Linear button.
export default function DetailSidebar({ name, logo, sidebar }: Props) {
  const { website, category, docs, contact } = sidebar;

  return (
    <div className="flex flex-col text-sidebar">
      <div className="flex items-center gap-sidebar-head-gap border-b border-divider pb-sidebar-divider-top-sm md:pb-sidebar-divider-top">
        <Image
          src={logo}
          alt=""
          width={48}
          height={48}
          className="size-detail-logo rounded-logo"
        />
        <div>
          <p className="font-medium">{name}</p>
          <p className="flex items-center gap-1 text-muted">
            By Linear
            <svg viewBox="0 0 16 16" aria-label="Verified" className="size-verified text-verified">
              {/* 12-point seal */}
              <path d="M8.00 0.00L9.71 1.62L12.00 1.07L12.67 3.33L14.93 4.00L14.38 6.29L16.00 8.00L14.38 9.71L14.93 12.00L12.67 12.67L12.00 14.93L9.71 14.38L8.00 16.00L6.29 14.38L4.00 14.93L3.33 12.67L1.07 12.00L1.62 9.71L0.00 8.00L1.62 6.29L1.07 4.00L3.33 3.33L4.00 1.07L6.29 1.62Z" fill="currentColor" strokeLinejoin="round" />
              <path d="M5.2 8.2l1.9 1.9 3.7-3.9" stroke="var(--color-background)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </p>
        </div>
      </div>

      <dl className="flex flex-col gap-field-gap pt-sidebar-divider-bottom">
        <div>
          <dt className="font-medium">Website</dt>
          <dd><ExternalLink {...website} /></dd>
        </div>
        {/* Category and Docs are desktop only, like Linear's mobile page */}
        {category && (
          <div className="hidden md:block">
            <dt className="font-medium">Category</dt>
            <dd className="text-muted">{category.join(", ")}</dd>
          </div>
        )}
        {docs && (
          <div className="hidden md:block">
            <dt className="font-medium">Docs</dt>
            <dd><ExternalLink {...docs} /></dd>
          </div>
        )}
        <div>
          <dt className="font-medium">Contact</dt>
          <dd><ExternalLink {...contact} /></dd>
        </div>
      </dl>

      {/* Not wired up, per the brief. Desktop only, like Linear's mobile page. */}
      <button
        type="button"
        className="mt-sidebar-button-top hidden h-nav-item w-full items-center justify-center rounded-full bg-button text-nav font-medium text-button-text transition-colors hover:bg-button-hover md:flex"
      >
        Add to Linear
      </button>
    </div>
  );
}
