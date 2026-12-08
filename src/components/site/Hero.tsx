import headshot400 from "@/assets/headshot-400.webp";
import headshot720 from "@/assets/headshot-720.webp";
import { IMPACT } from "@/lib/content";

import { CONTAINER, LinkedInButton, ProfileLinks } from "./links";

export function Hero() {
  return (
    <section
      id="top"
      className={`${CONTAINER} grid gap-10 pt-12 pb-12 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-16`}
    >
      <div className="md:col-span-7">
        <p className="font-mono text-[12px] tracking-[0.14em] text-primary uppercase">
          Product Analyst · BI
        </p>
        <h1 className="mt-6 text-[36px] leading-[1.04] font-light tracking-[-0.025em] sm:text-[44px] lg:text-[56px] xl:text-[64px] xl:leading-[1.02]">
          Turning data into{" "}
          <span className="block font-semibold text-primary">product decisions.</span>
        </h1>
        <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted-foreground">
          MS Business Analytics, UIUC '26. 8 years across Mu Sigma, EY and Axis Bank.
        </p>
        <p className="mt-7 inline-flex h-8 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-[12.5px]">
          <span className="size-2 rounded-full bg-ok" aria-hidden="true" />
          Open to Product Analyst &amp; BI roles
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
          <LinkedInButton />
          <a
            href="#work"
            className="inline-flex h-11 items-center rounded-md border border-foreground/20 px-5 text-[14px] font-medium transition-colors hover:border-primary"
          >
            See my work
          </a>
          <span className="mx-3 hidden h-6 w-px bg-border lg:block" aria-hidden="true" />
          <ProfileLinks />
        </div>
      </div>
      <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
        <img
          src={headshot720}
          srcSet={`${headshot400} 400w, ${headshot720} 720w`}
          sizes="(min-width: 768px) 280px, 260px"
          width={720}
          height={900}
          alt="Portrait of Ammratansh Ghildyal"
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/5] w-full max-w-[260px] rounded-lg bg-muted object-cover outline-1 -outline-offset-1 outline-foreground/5 md:ml-auto md:max-w-[280px]"
        />
      </div>
    </section>
  );
}

const CELL = [
  "pr-6 lg:pr-6",
  "border-l border-border px-6",
  "border-t border-border pr-6 lg:border-t-0 lg:border-l lg:px-6",
  "border-t border-l border-border px-6 lg:border-t-0",
] as const;

export function ImpactStrip() {
  return (
    <section aria-label="Impact in numbers" className={CONTAINER}>
      <ul className="grid grid-cols-2 border-y border-border lg:grid-cols-4">
        {IMPACT.map((item, index) => (
          <li key={item.label} className={`py-7 lg:py-8 ${CELL[index] ?? ""}`}>
            <p className="text-[32px] leading-tight font-light tracking-tight text-primary sm:text-[40px]">
              {item.value}
            </p>
            <p className="mt-1 text-[13px] text-muted-foreground">{item.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
