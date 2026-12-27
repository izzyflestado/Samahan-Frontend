import Link from "next/link";

type Crumb = { label: string; href?: string };

// The last crumb is the current page and is not a link.
export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-crumb-gap text-crumb text-muted">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-crumb-gap">
              {i > 0 && (
                <span aria-hidden="true" className="text-subtle">
                  /
                </span>
              )}
              {item.href && !isLast ? (
                <Link href={item.href} className="rounded-sm transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
