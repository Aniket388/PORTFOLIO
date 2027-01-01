# Aniket Jain: Portfolio

My portfolio is a small book you can flip through. It covers who I am, where I have worked, what I have built and how to reach me.

**Open it here: https://aniket388.github.io/PORTFOLIO/**

![The portfolio open on the Bio page](public/assets/preview.jpg)

## What is inside

| Section | What you will find |
| --- | --- |
| Bio | A short introduction |
| Work | BrandPixlr, HCLTech and CodSoft |
| Apps | Astro100MB, TruthGuard, FlowShare, Attendance Bot, Campus Circle, Dino benchmark and Shayaar |
| Stack | The tools I use and where I used them |
| Passions | Photography, film, books and YouTube |
| Study | Education and certificates |
| Mail | Contact details and links |

## How to use it

- Click the arrows, or press the left and right arrow keys, to turn pages.
- Use the tabs to jump to a section.
- Click **Full Resume** to see everything on one page.
- Quiet music starts when you turn a page. Use the speaker button to mute it.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm test` | Checks the page order, links and facts |
| `npm run lint` | Checks the types |
| `npm run build` | Builds the website into `dist/` |

## Where things are

- `src/data/` holds all the text. Edit these files to change what the book says.
- `src/components/` holds the book, its pages and the resume panel.
- `public/assets/` holds the photos, music and resume PDF.

Every push to `main` runs the tests and publishes the site with GitHub Pages.

## Make it your own

1. Click **Fork** at the top of this page.
2. Put your details in `src/data/portfolio.ts` and `src/data/passport.ts`.
3. Search `src/components/`, `src/App.tsx` and `index.html` for "Aniket", "NIET" and "aniket388", and change those lines too. Some page text, such as the cover name, is written there.
4. Replace every file in `public/assets/` with your own photos, music and resume. If you use the same file names, nothing else needs to change.
5. Update the checks in `src/data/*.test.ts` to match your details. The site publishes only when they pass.
6. In your fork, open **Settings > Pages** and set the source to **GitHub Actions**. Then open the **Actions** tab, turn workflows on and run **Publish website**.

The code is free to use under the [MIT License](LICENSE). My photos, resume, personal text and the music are not included in that license, so please swap them for yours.

**Built with** React, TypeScript, Vite and Tailwind CSS.
