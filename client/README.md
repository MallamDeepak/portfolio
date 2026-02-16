# Portfolio Client

This is a Vite + React + Tailwind static portfolio.

It includes:

- A normal portfolio view (single page)
- A terminal view toggle with basic Linux-style commands (`help`, `ls`, `cat <file>`) that prints data from `public/data/*.json`

To run locally:

1. cd client
2. npm install
3. npm run dev

To build without keeping `dist/` (clean workspace):

- `npm run build:clean`

Content lives in:

- `public/data/profile.json`
- `public/data/projects.json`
- `public/data/skills.json`
