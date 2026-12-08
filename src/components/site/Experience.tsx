import { EXPERIENCE } from "@/lib/content";

import { CONTAINER } from "./links";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={`${CONTAINER} pt-16 md:pt-24`}
    >
      <h2 id="experience-heading" className="text-[26px] font-semibold tracking-tight">
        Experience
      </h2>
      <div className="mt-8 border-b border-border">
        {EXPERIENCE.map((role) => (
          <article
            key={role.id}
            className="grid gap-4 border-t border-border py-10 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-5">
              <p className="font-mono text-[11.5px] tracking-[0.12em] text-primary uppercase">
                {role.dates}
              </p>
              <h3 className="mt-3 text-[24px] leading-snug font-semibold">{role.org}</h3>
              <p className="mt-2 text-[16px]">{role.role}</p>
            </div>
            <div className="flex flex-col justify-center md:col-span-7">
              {role.summary ? (
                <p className="text-[14px] leading-relaxed text-muted-foreground">{role.summary}</p>
              ) : null}
              {role.courses ? (
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  Courses: {role.courses.join(" · ")}
                </p>
              ) : null}
              {role.points.length > 0 ? (
                <ul className="space-y-3 text-[14px] leading-relaxed text-muted-foreground">
                  {role.points.map((point) => (
                    <li key={point} className="relative pl-5">
                      <span
                        className="absolute top-[0.7em] left-0 h-px w-2.5 bg-primary"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
              {role.tools.length > 0 ? (
                <p className="mt-6 font-mono text-[12px] text-muted-foreground">
                  {role.tools.join(" · ")}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
