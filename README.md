# Ahmed Khaled — Data Analyst Portfolio

A modern, responsive personal portfolio built with clean, zero-dependency HTML5, Vanilla CSS, and modular JavaScript.

## Quick Customization

Open [`js/data.js`](js/data.js) — it acts as the single source of truth for everything on the site:

1. **Personal Links & Contact (`profile`)**
   - Update `location`, `email`, `emailHref`, `linkedin`, `linkedinHref`, `github`, and `githubHref`.
   - Optionally add a `formEndpoint` (e.g., Formspree or Web3Forms) to enable live email delivery from the contact form.
2. **Skills & Proficiency (`skills`)**
   - Adjust each skill's `levelLabel` (e.g., `Foundational`, `Working Knowledge`, `Actively Building`) and `levelScore` (`1`–`4`) to accurately reflect your real experience.
3. **Projects (`projects`)**
   - Replace the editable template slots once you complete real projects on public or freelance datasets.
   - Change `status` to `'completed'`, `'in-progress'`, or `'planned'`, update `businessProblem`, `keyInsights`, and `githubUrl`.
   - To display real dashboard screenshots instead of the built-in SVG layout previews, swap the SVG inside `preview-graphic` with an `<img>` tag pointing to your screenshot under `assets/`.
4. **Learning Journey (`journey`)**
   - Update each phase's `dateLabel` and copy to match your actual timeline.

## Local Preview

Open `index.html` directly in your browser, or serve the folder locally:

```bash
python3 -m http.server 8080
```

## Deploy

Push this folder to GitHub and enable **GitHub Pages**, or connect the repository directly to **Netlify** or **Vercel** (no build step required).
