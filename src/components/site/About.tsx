import type { ReactNode } from "react";

import { ABOUT_PARAGRAPHS, RECOGNITION, SKILLS } from "@/lib/content";

import { CONTAINER, LinkedInButton, ProfileLinks } from "./links";

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-border py-10 md:grid-cols-12 md:gap-10">
      <h3 className="text-[18px] font-semibold md:col-span-5">{title}</h3>
      <div className="md:col-span-7">{children}</div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={`${CONTAINER} pt-16 md:pt-24`}>
      <h2 id="about-heading" className="text-[26px] font-semibold tracking-tight">
        About
      </h2>
      <div className="mt-8">
        <Row title="About me">
          <div className="space-y-4 text-[16px] leading-relaxed">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Row>
        <Row title="Skills">
          <dl className="space-y-5">
            {SKILLS.map((skill) => (
              <div key={skill.group}>
                <dt className="font-mono text-[11.5px] tracking-[0.12em] text-primary uppercase">
                  {skill.group}
                </dt>
                <dd className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                  {skill.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </Row>
        <Row title="Recognition">
          <ul className="space-y-5">
            {RECOGNITION.map((item) => (
              <li key={item.title}>
                <p className="text-[15px] font-medium">{item.title}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </Row>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border md:mt-24">
      <div className={`${CONTAINER} py-12`}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="max-w-[440px] text-[17px] leading-relaxed">
              The best way to reach me is on LinkedIn. I am always open to a good conversation.
            </p>
            <div className="mt-6">
              <LinkedInButton />
            </div>
          </div>
          <ProfileLinks />
        </div>
        <p className="mt-12 text-[13px] text-muted-foreground">© Ammratansh Ghildyal</p>
      </div>
    </footer>
  );
}
