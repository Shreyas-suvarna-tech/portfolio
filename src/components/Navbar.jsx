import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "../data/content.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B0D12]/70 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="text-lg font-extrabold tracking-tight">Shreyas<span className="grad-text">.</span></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const id = n.toLowerCase();
            return (
              <li key={n} className="relative">
                <a href={`#${id}`} aria-current={active === id ? "page" : undefined}
                  className={`block px-3 py-2 text-sm font-medium transition-colors ${active === id ? "text-white" : "text-slate-400 hover:text-white"}`}>{n}</a>
                {active === id && <motion.span layoutId="nav-ind" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-gradient-to-r from-violet-500 to-blue-500" />}
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost !px-3 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0B0D12] px-5 lg:hidden">
            {nav.map((n) => (
              <li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3 text-slate-300">{n}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
