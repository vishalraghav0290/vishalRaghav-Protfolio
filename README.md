This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

## License

This project is licensed under the [MIT License](LICENSE).

## Portfolio content

The homepage renders public GitHub data and the [Hashnode RSS feed](https://vishalraghav.hashnode.dev/rss.xml) on the server. The first visit after 30 minutes triggers background revalidation. Two independent caches let the other section refresh if a source fails. On errors the affected section uses a checked-in public snapshot and retries after two minutes. Review that snapshot when retiring a project or article.

## Project selection

The homepage keeps two approved case studies for MacDrop and CrossFlow. The site never queries their private repositories. The third feature and up to six pins come from eligible public GitHub results. The two most recently updated reviewed public projects also appear in the introduction.

Each reviewed project has three editorial scores. Logic measures the difficulty of the algorithms or interaction model (0–4). Integrations measure the coordination between platforms, APIs and rendering systems (0–3). State handling covers persistence, validation and failure recovery (0–3). The total orders projects within their sections. A more recent push breaks a tie between public projects. The stars beside each pin are GitHub stars.

| Project | Logic | Integrations | State | Example |
| --- | ---: | ---: | ---: | --- |
| AeroTrack | 4 | 3 | 3 | Great-circle interpolation, live feeds and a shared map cache |
| MacDrop | 3 | 3 | 3 | Cross-device streaming, approval and file verification |
| CrossFlow | 4 | 3 | 2 | Screen-edge detection and input routing between operating systems |
| Habitweft | 3 | 2 | 3 | Weekly goals across calendar boundaries and consistent exports |
| NexBoard | 4 | 2 | 2 | Hit testing, coordinate transforms and undo history |
| MakeItHuman | 3 | 2 | 2 | Preserving Word citations and checking PDF text fit |
| X Feed Filter | 2 | 2 | 2 | On-device matching across embedded posts |
| Velocity | 2 | 2 | 1 | Loading and framing a 3D model with camera controls |

Update public project summaries and ratings in `src/lib/reviews.ts`. The fallback snapshot goes through the same selection rules. An eligible new project can enter the last pin before its review if it is more recent than the last selected pin. Use GitHub topics for overrides.

- `portfolio-featured` prioritizes a project for the public featured slot.
- `portfolio-experiment` limits a project to experiments unless also featured.
- `portfolio-complexity-1` through `portfolio-complexity-10` override the editorial total.
- `portfolio-hidden` removes a project from the live feed. Keep the snapshot updated after changing visibility. Local exclusions in `selection.ts` apply to both feeds.

## Résumé

The résumé at `/resume` has a responsive HTML layout. After a content change, print that page as A4 at 100% without browser headers or footers and replace `public/Vishal-Raghav-Resume.pdf`. Check that it stays on one page and the seven contact and project links work. The site serves this file as an attachment.

## Publishing

Publish normally on Hashnode. The six newest distinct articles appear with links to their original pages. The sitemap, canonical URLs and JSON-LD identify the public project pages. The homepage lists the same projects and articles in its HTML and structured data.

Use Node 22.18+ or 24. Run `npm ci`, `npm test` and `npm run build` to validate a change. After `npm start`, check the HTML at `/`, `/projects/macdrop`, `/projects/crossflow`, `/sitemap.xml` and `/robots.txt`.
