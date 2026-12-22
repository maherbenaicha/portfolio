import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechIcon, hasTechIcon } from "@/components/ui/TechIcon";
import { EXPERIENCE } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeader
          label="Experience"
          title="Software built"
          accent="with real teams."
          intro="Two engineering internships, in recruitment tools and enterprise automation."
        />
        <ol className="space-y-4">
          {EXPERIENCE.map((e, i) => (
            <FadeIn as="li" key={e.org} delay={i * 0.06} className="glass p-5 md:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                {e.period} · {e.location}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight md:text-xl">{e.org}</h3>
              <p className="mt-1 text-sm font-semibold text-text">{e.title}</p>
              <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted md:text-base">{e.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {e.tech.map((t) => (
                  <li key={t} className="chip">
                    {hasTechIcon(t) && <TechIcon name={t} size={13} />}
                    {t}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
