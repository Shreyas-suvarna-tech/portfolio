import { useState } from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data/content.js";

const empty = { name: "", email: "", subject: "", message: "" };
const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a subject.";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
};

export default function Contact() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const err = validate(v);
    setErrors(err);
    if (Object.keys(err).length) return setStatus(null);
    if (!profile.formEndpoint) {
      // No backend configured: be honest and fall back to the visitor's email app.
      const body = encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${body}`;
      return setStatus({ ok: true, text: "Your email app should open with the message ready to send. (No server is configured, so nothing was sent automatically.)" });
    }
    try {
      const r = await fetch(profile.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error();
      setV(empty);
      setStatus({ ok: true, text: "Thanks! Your message was sent." });
    } catch {
      setStatus({ ok: false, text: "Something went wrong. Please email me directly." });
    }
  }

  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      {props.as === "textarea" ? (
        <textarea id={k} rows={5} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={`${k}-e`} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-violet-400" />
      ) : (
        <input id={k} type={props.type || "text"} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={`${k}-e`} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-violet-400" />
      )}
      <p id={`${k}-e`} className="mt-1 min-h-4 text-xs text-rose-400">{errors[k]}</p>
    </div>
  );

  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="space-y-4 lg:col-span-2">
          <p className="text-slate-400">Have an opportunity, project or question? I'd love to hear from you.</p>
          {[[Mail, profile.email, `mailto:${profile.email}`], [Linkedin, "LinkedIn", profile.linkedin], [Github, "GitHub", profile.github]].map(([Icon, t, h]) => (
            <a key={t} href={h} className="glass flex items-center gap-3 rounded-xl p-4 text-sm transition hover:border-violet-400/40"><Icon size={18} className="text-violet-400" />{t}</a>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={submit} noValidate className="glass rounded-2xl p-6">
            <div className="grid gap-x-4 sm:grid-cols-2">{field("name", "Name")}{field("email", "Email", { type: "email" })}</div>
            {field("subject", "Subject")}
            {field("message", "Message", { as: "textarea" })}
            <button type="submit" className="btn btn-primary mt-2">Send Message</button>
            <p role="status" aria-live="polite" className={`mt-4 text-sm ${status?.ok ? "text-emerald-400" : "text-rose-400"}`}>{status?.text}</p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
