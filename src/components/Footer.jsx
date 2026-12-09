import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { nav, profile } from "../data/content.js";
export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div><p className="font-bold">{profile.name}</p><p className="text-sm text-slate-500">{profile.title}</p></div>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-slate-400">
          {nav.map((n) => <li key={n}><a className="hover:text-white" href={`#${n.toLowerCase()}`}>{n}</a></li>)}
        </ul>
        <div className="flex gap-3 text-slate-400">
          <a aria-label="GitHub" href={profile.github}><Github size={18} /></a>
          <a aria-label="LinkedIn" href={profile.linkedin}><Linkedin size={18} /></a>
          <a aria-label="Email" href={`mailto:${profile.email}`}><Mail size={18} /></a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pb-8 text-xs text-slate-500 sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a href="#home" className="btn btn-ghost !min-h-10 !py-1.5 text-xs"><ArrowUp size={14} />Back to top</a>
      </div>
    </footer>
  );
}
