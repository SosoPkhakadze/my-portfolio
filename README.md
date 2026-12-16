# Soso Pkhakadze

Personal portfolio built with React, TypeScript, Vite and Framer Motion.

## Local preview

- Run `npm ci` once, then `npm run dev -- --host 127.0.0.1`.
- Run `npm run review` to generate `Soso-Portfolio.html`. Open the file in a browser for a self-contained preview with the images, five narrated films, captions, fonts and résumé embedded. Links to other websites need internet access.
- Run `npm run build` followed by `npm run preview -- --host 127.0.0.1` to check the production build locally.

## Updating the site

Edit roles, skills and product descriptions in `src/work.ts`. The main layout lives in `src/pages/Index.tsx`. Project interactions live in `src/components/ProductView.tsx`. Store public screenshots in `public/work` and the current downloadable PDF at `public/Soso-Pkhakadze-Resume.pdf`. Regenerate the preview after changes.

The default build targets a domain root. Use `npm run build -- --base=/my-portfolio/` to test the GitHub Pages subpath. Neither build publishes changes.

The winter design uses original generated artwork in `src/assets`. `src/components/Winter.tsx` selects the castle image by viewport size and handles snowfall, the library and the observatory. The night and daylight theatre paintings sit in the gallery. The moving train shares its coordinate system with the bridge in both village scenes. See `Railway.tsx`, `Charms.tsx` and `src/winter.css` for the railway, hat and weather effects. The project map and Skills book are in `Exhibits.tsx`, the two finales are in `SkyShow.tsx` and the new layout rules are in `src/exhibits.css`. The older `scripts/landscape.mjs` generates only the previous mountain panorama. The five campaign posters, 15-second films with audio and matching English captions in `public/work` are the studio's public concept pieces.
