import { Code2, Layout, Server, Database, Wrench, Github, GraduationCap, Trophy, Sparkles } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { about, skills, projects, education, achievements } from "../data/content.js";

const icons = { Code2, Layout, Server, Database, Wrench };

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A builder who keeps learning">
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="space-y-4 leading-relaxed text-slate-400 lg:col-span-3">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1} className="glass rounded-2xl p-6 lg:col-span-2">
          <ul className="space-y-3">
            {about.traits.map((t) => <li key={t} className="flex items-center gap-3 text-slate-200"><Sparkles size={16} className="text-violet-400" />{t}</li>)}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technical toolkit">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <Reveal key={s.category} delay={i * 0.06}>
              <div className="glass h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-violet-400/40">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-blue-500/20 text-violet-300"><Icon size={20} /></div>
                <h3 className="font-semibold">{s.category}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((it) => <li key={it} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{it}</li>)}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function LinkBtn({ href, icon: Icon, label }) {
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-ghost !min-h-10 !py-1.5 text-xs"><Icon size={14} />{label}</a>
  ) : (
    <span title="Add link in content.js" aria-disabled="true" className="btn !min-h-10 cursor-not-allowed !py-1.5 text-xs text-slate-600 border border-white/5"><Icon size={14} />{label} (add link)</span>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-2 hover:border-violet-400/40 hover:shadow-[0_20px_50px_-20px_rgba(139,92,246,.5)]">
              <div className="grid aspect-[2/1] place-items-center bg-gradient-to-br from-violet-600/20 to-blue-600/10">
                {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover" /> :
                  <span className="text-xs text-slate-500">Screenshot placeholder</span>}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => <li key={t} className="rounded-full bg-violet-500/10 px-2.5 py-1 text-xs text-violet-300">{t}</li>)}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  <LinkBtn href={p.github} icon={Github} label="GitHub" />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic journey">
      <ol className="relative ml-3 space-y-8 border-l border-white/10">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <li className="relative pl-8">
              <span className="absolute -left-[17px] top-1 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500"><GraduationCap size={15} /></span>
              <div className="glass rounded-2xl p-6">
                <p className="text-xs font-semibold text-violet-300">{e.period}</p>
                <h3 className="mt-1 text-lg font-semibold">{e.degree}</h3>
                <p className="text-slate-400">{e.school}</p>
                <p className="mt-2 text-sm text-slate-500">{e.detail}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements & Activities" title="Hackathons & events">
      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.08}>
            <div className="glass flex gap-4 rounded-2xl p-6 transition hover:-translate-y-1 hover:border-blue-400/40">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-blue-500/20 text-blue-300"><Trophy size={22} /></div>
              <div><h3 className="font-semibold">{a.title}</h3><p className="text-sm text-slate-300">{a.subtitle}</p><p className="text-sm text-slate-500">{a.org}</p></div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
