import { CONTAINER, LinkedInButton } from "./links";

const SECTIONS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
] as const;

export function Header() {
  return (
    <header className="z-40 border-b border-border bg-background/90 backdrop-blur-sm md:sticky md:top-0">
      <div className={`${CONTAINER} flex flex-wrap items-center justify-between md:h-[72px]`}>
        <a href="#top" className="flex h-16 items-center text-[15px] font-semibold tracking-tight">
          Ammratansh Ghildyal
        </a>
        <nav
          aria-label="Sections"
          className="order-3 -mx-5 w-[calc(100%_+_2.5rem)] border-t border-border px-5 sm:-mx-8 sm:w-[calc(100%_+_4rem)] sm:px-8 md:order-none md:mx-0 md:ml-auto md:w-auto md:border-0 md:px-0"
        >
          <ul className="flex items-center gap-7 text-[13.5px] text-muted-foreground md:gap-9">
            {SECTIONS.map((section) => (
              <li key={section.href}>
                <a
                  href={section.href}
                  className="flex h-11 items-center transition-colors hover:text-primary"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:ml-11">
          <LinkedInButton size="sm" />
        </div>
      </div>
    </header>
  );
}
