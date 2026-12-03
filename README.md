# Rageshwaran P. — Engineering Portfolio

Personal site for Rageshwaran P., an Electrical and Electronics Engineering student. The hero follows the dark violet reference: orbit labels, a particle torus, and the stat bar. Later sections use the resume: education, skills, internships, projects, the ICCPCT paper, competitions, and certifications.

## Run locally

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm run preview
```

The downloadable resume is `public/Rageshwaran_P_Resume.pdf`.

## Publish on GitHub, then Vercel

1. Create an empty GitHub repository.
2. From this folder:

```bash
git add .
git commit -m "Add engineering portfolio"
git branch -M main
git remote add origin https://github.com/<your-user>/<repo>.git
git push -u origin main
```

3. In Vercel, import that GitHub repository.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Deploy. `vercel.json` already sets those values and sends unknown paths to `index.html`.

No environment variables are required.
