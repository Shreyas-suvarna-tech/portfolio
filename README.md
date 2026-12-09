# Shreyas S – Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide Icons.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```
Requires Node.js 18+.

## Customize
All content lives in `src/data/content.js`:
- Replace every `PLACEHOLDER` (email, GitHub, LinkedIn, photo, resume).
- Put your photo in `public/` (e.g. `profile.jpg`) and set `photo: "/profile.jpg"`.
- Your CV is at `public/resume.pdf`; replace that file to update it.
- Add the real `github` link per project; an empty one shows as a disabled button.
- Fill the `[Add ...]` education details.
- Contact form: set `formEndpoint` (Formspree / Web3Forms URL) to send real messages. Without it the form opens the visitor's email app and says so.
- Update `og:url` / add `og:image` in `index.html` after deploying.

## Deploy
**Vercel:** push to GitHub → vercel.com → Import project → framework "Vite" (build `npm run build`, output `dist`) → Deploy.
**Netlify:** push to GitHub → Add new site → Import → build `npm run build`, publish `dist` (`netlify.toml` included).
