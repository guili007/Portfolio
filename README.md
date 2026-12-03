# Portfolio — Guili Monghiro

Static portfolio site (no build step), deployed on Vercel: https://monghiro.vercel.app

## Structure

```
index.html                 page markup
assets/css/main.css        design tokens (dark + light themes) and all styles
assets/js/projects.js      project catalogue: the single source of truth for the Work section
assets/js/main.js          theme switch, loader, globe, cursor, project grid, case-study dialog, demos
assets/img/projects/       project screenshots (WebP, 1200px wide)
```

## Add a project

Add an object to `window.PROJECTS` in `assets/js/projects.js`:

- `featured: true` + `image` gives a large card with a screenshot and a case-study dialog.
- Without `featured`, the project goes into the **Archive** table.
- `cats` drives the filters (`saas`, `web`, `ai`, `mobile`, `brand`, `learning`).

Card numbers, filter counts and totals update on their own.

## Theme

Dark / Light is stored in `localStorage` (`gm-theme`) and follows the system setting until the visitor picks one.
Switch it with the nav toggle, the giant **DARK / LIGHT** words, or the `T` key.
Colours come from CSS variables in `:root` and `:root[data-theme="light"]`.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server.
