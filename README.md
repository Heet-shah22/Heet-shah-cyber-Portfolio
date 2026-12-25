# Heet Shah — Portfolio (Local Offline Build)

A standalone, light-themed editorial portfolio built with plain HTML, CSS, JavaScript, and original inline SVG artwork. It runs directly from disk (`file://`) in Microsoft Edge, Chrome, Firefox, or Safari—no server, packages, downloads, or network access required.

## Open & preview
Double-click `portfolio/index.html` or paste this path into Edge:

```text
file:///C:/Users/Heets/OneDrive/Documents/Skydive/portfolio/index.html
```

## Edit your content (`data.js`)
Almost everything you might want to update lives in **`portfolio/data.js`**:
- **Identity & greeting words**: `profile.name`, `profile.leftCaption`, `profile.rightCaption`, `profile.greetings`
- **About & resume**: `profile.aboutLead`, `profile.aboutParagraphs`, `profile.tools`, `profile.resumeEntries`
- **Email & social links**: replace `profile.email` (`your-email@example.com`) and fill in any `url` inside `profile.socials` with `isPlaceholder: false`
- **Skills stack cards**: edit the `skills` array (each entry pairs with a pinned visual diagram)
- **Projects & filters**: edit `filters` and `projects` (all 5 entries are currently framed honestly as academic exercises / editable drafts; add a real `liveUrl` whenever ready)

## Replace the hero portrait photo
1. Save your photo inside `portfolio/` (currently set to `heet-portrait.jpeg`).
2. Update `profile.portraitSrc` and `profile.portraitAlt` in `portfolio/data.js` (leave `portraitSrc: ""` to show the neutral `HS` SVG placeholder). If the image file is missing or renamed, the page automatically falls back to the `HS` placeholder.

## Export resume to PDF
Open the **About** section → click **Preview Resume** → click **Print / PDF** → choose **Save as PDF**. Only the resume dialog is printed.

## Accessibility & motion
- Keyboard shortcuts: `Tab` / `Shift+Tab` (focus-trapped inside open dialogs), `Esc` (close modals / skip intro), `ArrowLeft` / `ArrowRight` (switch project filters or navigate between open projects).
- Automatically respects **`prefers-reduced-motion: reduce`**: skips the intro curtain, shows the completed handwritten `Heet` signature immediately, and disables parallax/tilts while keeping every control functional.

## Files in this folder
- `index.html` — semantic page markup & modals
- `styles.css` — light gray / white / charcoal / warm orange design system & animations
- `data.js` — editable profile, coursework, skills, and draft project data
- `art.js` — original inline SVG artwork, irregular extruded hexagonal relief, and replaceable `HS` portrait frame
- `heet-signature.webp` — local animated transparent signature referenced relatively in `index.html` and `app.js` (styled to dark charcoal ink via non-destructive CSS filter on the light palette)
- `app.js` — intro curtain, damped scroll choreography, sticky card stacking, filter transitions, modals, and focus trap
