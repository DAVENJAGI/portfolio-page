# Portfolio v2

React + Vite, split layout, GitHub Primer palette, light-up grid background.
All content lives in `src/data/portfolio.json`.

```bash
npm install
npm run dev
npm run build         
npm run build:single   
```

## Adding images
Put files in `public/images/` and reference them by path in `portfolio.json`:
- Profile photo: `"photo": "images/me.jpg"` (shown in the sidebar; a monogram shows when empty)
- Project screenshot: `"image": "images/olympus.png"` on a project (16:10 works best; the emoji tile shows when empty)
- Résumé: `"resume": "images/resume.pdf"` (adds buttons in the sidebar and the Contact section)

## Structure
- `src/data/portfolio.json`: profile, experience, projects, skills, certifications, activity
- `src/services/api.js`: data access (swap for a fetch or real backend later)
- `src/hooks/`: `useResource` + `useProfile`, `useProjects`, `useExperience`, `useSkills`, `useCertifications`, `useActivity`; `useScrollSpy`, `useGridGlow`, `useTheme`, `useCopy`
- `src/components/`: `Sidebar`, `SideNav`, `SocialLinks`, `Avatar`, `GridBackground`, `ThemeToggle`, `Section`, `Pills`, `ExperienceItem`, `ProjectCard`, `CertificationItem`, `ActivityGraph`, `Async`, `icons`
- `src/sections/`: `About`, `Experience`, `Projects`, `Skills`, `Certifications`, `Contact`
- `src/styles.css`: Primer color tokens at the top (bg-1/2/3, bd-1/2/3, accents)

## Updating
- New job: add an object to `experience.work`. New project: add to `projects`.
- Remove a section: delete it from `App.jsx` and its entry in `src/constants.js`.
- Real activity graph: set `"source": "real"` under `activity` and add `"days": {"2026-11-03": 4}`.
- Grid size: change `CELL` in `src/hooks/useGridGlow.js` and `background-size` of `.grid-bg` together.
