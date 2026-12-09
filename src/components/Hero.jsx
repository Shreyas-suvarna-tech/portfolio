import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import { profile } from "../data/content.js";

export default function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % profile.roles.length), 2400);
    return () => clearInterval(t);
  }, [reduce]);
  const socials = [[Github, profile.github, "GitHub"], [Linkedin, profile.linkedin, "LinkedIn"], [Mail, `mailto:${profile.email}`, "Email"]];
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div aria-hidden className="orb pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" />
      <div aria-hidden className="orb pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <p className="mb-4 inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">{profile.title}</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-6xl">Hi, I'm <span className="grad-text">{profile.name}</span></h1>
          <p className="mt-4 text-lg font-medium text-slate-300 sm:text-xl">{profile.tagline}</p>
          <div className="mt-3 h-8 text-lg font-semibold text-blue-300" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                {profile.roles[i]}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-400">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">View My Projects <ArrowRight size={16} /></a>
            <a href={profile.resume} download="Shreyas_S_CV.pdf" className="btn btn-ghost"><Download size={16} />Download Resume</a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
          </div>
          <div className="mt-8 flex gap-3">
            {socials.map(([Icon, href, label]) => (
              <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={label}
                className="glass grid h-11 w-11 place-items-center rounded-xl text-slate-300 transition hover:-translate-y-1 hover:text-white"><Icon size={18} /></a>
            ))}
          </div>
        </div>
        <motion.div className="order-1 mx-auto lg:order-2" initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
          <div className="relative">
            <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-violet-600 to-blue-500 opacity-40 blur-2xl" />
            <div aria-hidden className="absolute -right-4 -top-4 h-20 w-20 rounded-2xl border border-violet-400/40" />
            <div aria-hidden className="absolute -bottom-4 -left-4 h-20 w-20 rounded-full border border-blue-400/40" />
            <div className="glass relative grid h-72 w-72 place-items-center overflow-hidden rounded-[2rem] p-2 sm:h-96 sm:w-96">
              {profile.photo ? (
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-full w-full rounded-[1.5rem] object-cover object-top" />
              ) : (
                <div className="grid h-full w-full place-items-center rounded-[1.5rem] bg-gradient-to-br from-violet-500/20 to-blue-500/10 text-center">
                  <div><span className="grad-text text-7xl font-extrabold">SS</span><p className="mt-2 text-xs text-slate-500">Add your photo in content.js</p></div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
