import Image from "next/image";
import Link from "next/link";
import { getIntegrationHref, type Integration } from "@/data/integrations";

// One card = one link. Hover and keyboard focus look the same.
export default function IntegrationCard({ slug, name, description, logo }: Integration) {
  return (
    <li>
      <Link
        href={getIntegrationHref(slug)}
        className="group flex h-full flex-col overflow-hidden rounded-card border border-card-border bg-card transition-colors hover:bg-card-hover focus-visible:bg-card-hover"
      >
        <div className="flex h-card-media items-center justify-center">
          {/* Decorative: the name is already in the text below */}
          <Image src={logo} alt="" width={84} height={84} className="size-card-logo" />
        </div>

        <div className="flex flex-1 items-end gap-card-arrow-gap border-t border-card-border p-card-pad">
          <div className="flex min-w-0 flex-1 flex-col gap-card-text-gap">
            <h2 className="text-card-name font-medium text-muted">{name}</h2>
            <p className="line-clamp-2 text-card-text font-medium">{description}</p>
          </div>

          <span
            aria-hidden="true"
            className="flex size-card-arrow shrink-0 items-center justify-center rounded-full border border-card-border text-muted transition-colors group-hover:border-transparent group-hover:bg-arrow-hover group-hover:text-foreground group-focus-visible:border-transparent group-focus-visible:bg-arrow-hover group-focus-visible:text-foreground"
          >
            <svg viewBox="0 0 16 16" fill="none" className="size-4">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </Link>
    </li>
  );
}
