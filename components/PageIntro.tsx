// Breadcrumb and the page's only h1.
export default function PageIntro() {
  return (
    <div className="flex flex-col items-center gap-intro-gap px-page pt-intro-top text-center">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-crumb-gap text-crumb text-muted">
          <li>
            <a
              href="https://linear.app/integrations"
              className="rounded-sm transition-colors hover:text-foreground"
            >
              Integrations
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">Essentials</li>
        </ol>
      </nav>

      <h1 className="max-w-title text-title font-semibold text-balance">
        Key integrations to enhance your Linear experience
      </h1>
    </div>
  );
}
