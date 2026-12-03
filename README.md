# Portfolio V2

Vue 3 + TypeScript + Vite. One component per file, all content in a single data file.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build
```

## Change the content

Everything you read on the site comes from **`src/data/portfolio.ts`**:

| What | Where in the file |
| --- | --- |
| Name, headline, intro, links, CV path | `profile` |
| Section titles, numbers, order, icons | `sections` |
| Featured projects (with screenshot) | `projects` |
| Smaller project cards | `otherProjects` |
| Jobs and internships | `experiences` |
| Skills and education | `skillGroups`, `education` |
| Hero numbers | `stats` |
| ⌘K shortcut keys | `shortcuts` |
| Buttons and small texts | `ui` |

Tips:
- Wrap a word in `*stars*` in a headline or section title to show it in the blue italic style.
- Dates use `YYYY-MM`. Periods and durations ("1 an 4 mois") are computed, and a job without `end` shows "Présent".
- Section shortcuts follow the order of `sections` (1, 2, 3…). Add or reorder a section there and the header and ⌘K menu follow.
- Add an `email` to `profile` if you want it shown in the contact section.

## Files to add in `public/`

- `Mourad-Arejdal-CV.pdf` (name set in `profile.cv`)
- Project screenshots: `java-microservice.png`, `image.png`, `marsam.png`, `elk.png` (names set in `projects`). Copy them from your old portfolio's `public` folder. A placeholder shows while a file is missing.

## Structure

```
src/
  data/          portfolio.ts (content), icons.ts
  types/         TypeScript types for the content
  composables/   useTheme, useLocalTime, useCommandPalette
  utils/         date, platform, scroll helpers
  styles/        main.css (tokens, reset, shared classes)
  components/
    layout/      AppHeader, AppFooter, BackgroundGlow
    sections/    Hero, Work, Experience, OtherProjects, Skills, Contact
    cards/       ProjectRow, ProjectCard, ExperienceItem, SkillGroup, EducationList
    ui/          AccentText, AppIcon, BrowserFrame, KeyCaps, LinkList, SectionHead, TagList
    palette/     CommandPalette
```

## Deploy on Netlify

Build command `npm run build`, publish directory `dist`.
