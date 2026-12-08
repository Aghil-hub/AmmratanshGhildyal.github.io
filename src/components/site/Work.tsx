import { CASE_STUDIES, MORE_WORK, type CaseStudy } from "@/lib/content";

import { CONTAINER, ExternalLink } from "./links";

const FRAME = "rounded-lg bg-card outline-1 -outline-offset-1 outline-foreground/10";

function CaseRow({ study, index }: { study: CaseStudy; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <article className="grid gap-6 border-t border-border py-10 md:grid-cols-12 md:gap-10">
      <a
        href={study.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="md:col-span-5"
      >
        <img
          src={study.image.large}
          srcSet={`${study.image.small} 480w, ${study.image.large} ${study.image.largeWidth}w`}
          sizes="(min-width: 768px) 460px, 100vw"
          width={960}
          height={600}
          alt={study.image.alt}
          loading="lazy"
          decoding="async"
          className={`aspect-[16/10] w-full object-cover object-left-top ${FRAME}`}
        />
      </a>
      <div className="flex flex-col justify-center md:col-span-7">
        <p className="font-mono text-[11.5px] tracking-[0.12em] text-primary uppercase">
          {number} · {study.tag}
        </p>
        <h3 className="mt-3 text-[24px] leading-snug font-semibold">{study.title}</h3>
        <p className="mt-2 text-[16px]">{study.problem}</p>
        <p className="mt-2 text-[14px] text-muted-foreground">{study.result}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="font-mono text-[12px] text-muted-foreground">{study.tools.join(" · ")}</p>
          <p className="flex items-center gap-6 text-[13.5px] font-medium text-primary">
            {study.codeHref ? (
              <ExternalLink href={study.codeHref} className="py-1 hover:underline">
                <span className="sr-only">{study.title}: </span>Code{" "}
                <span aria-hidden="true">→</span>
              </ExternalLink>
            ) : null}
            <ExternalLink href={study.href} className="py-1 hover:underline">
              <span className="sr-only">{study.title}: </span>
              {study.linkLabel} <span aria-hidden="true">→</span>
            </ExternalLink>
          </p>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className={`${CONTAINER} pt-16 md:pt-24`}>
      <h2 id="work-heading" className="text-[26px] font-semibold tracking-tight">
        Selected work
      </h2>
      <div className="mt-8 border-b border-border">
        {CASE_STUDIES.map((study, index) => (
          <CaseRow key={study.title} study={study} index={index} />
        ))}
      </div>
    </section>
  );
}

export function MoreWork() {
  return (
    <section aria-labelledby="more-work-heading" className={`${CONTAINER} pt-16`}>
      <h2 id="more-work-heading" className="text-[18px] font-semibold">
        More work
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {MORE_WORK.map((item) => (
          <li key={item.title}>
            <ExternalLink
              href={item.href}
              className="block h-full overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary"
            >
              <img
                src={item.image}
                width={560}
                height={350}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full border-b border-border object-cover object-left-top"
              />
              <span className="block p-4 sm:p-5">
                <span className="block font-mono text-[11px] tracking-[0.1em] text-primary uppercase">
                  {item.tag}
                </span>
                <span className="mt-2 block text-[15px] font-medium">{item.title}</span>
              </span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
