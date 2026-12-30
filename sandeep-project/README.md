# Sandeep Kumar, Electrician: website

Next.js (static export), Three.js 3D house, GSAP and Lenis animation.

- `npm run dev`: run locally at http://localhost:3000
- `npm run build`: build the static site into `out/`
- `src/data/business.js`: name, phone, hours, services and questions
- `src/data/reviews.js`: add real reviews here to show the section
- `src/components/house/`: the 3D house; camera stops are in `state.js`
- `public/photos/sandeep/`: web-sized photos used on the site
- `photos-original/`: full-size originals, not published
- `render.yaml`: Render Static Site settings

`three` is kept at 0.187 because `postprocessing` does not support 0.188 yet.
