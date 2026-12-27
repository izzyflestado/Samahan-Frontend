import Image from "next/image";
import Link from "next/link";

// Links show from the "nav" breakpoint (see --breakpoint-nav); below it the hamburger shows.
const links = ["Product", "Resources", "Customers", "Pricing", "Now", "Contact"];

// The only place the logo size is set. The PNG is 4:1.
const logo = { width: 88, height: 22 };

// Shared by the nav links and "Log in".
const linkStyle =
  "flex h-nav-item items-center rounded-full px-nav-item-x text-nav text-muted transition-colors hover:bg-nav-hover hover:text-foreground";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background">
      <div className="flex h-header-mobile items-center justify-between px-page sm:h-header">
        <Link href="/" className="rounded-md">
          <Image
            src="/logos/Linear wordmark-light.png"
            alt="Linear home"
            width={logo.width}
            height={logo.height}
            priority
          />
        </Link>

        <nav aria-label="Main" className="flex items-center">
          <ul className="hidden items-center nav:flex">
            {links.map((label) => (
              <li key={label}>
                <a href="#" className={linkStyle}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="mx-nav-divider hidden h-divider w-px bg-line nav:block"
          />

          <a href="#" className={linkStyle}>
            Log in
          </a>
          <a
            href="#"
            className="ml-nav-gap flex h-nav-item w-signup items-center justify-center rounded-full border border-button bg-button text-nav font-medium text-button-text transition-colors hover:bg-button-hover"
          >
            Sign up
          </a>

          <button
            type="button"
            aria-label="Open menu"
            className="-mr-menu-offset-mobile ml-nav-gap flex size-tap items-center justify-center text-foreground sm:-mr-menu-offset nav:hidden"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="size-menu-icon-mobile sm:size-menu-icon"
            >
              <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
