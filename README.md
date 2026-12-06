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

MacDrop and CrossFlow have public case studies under `/projects`. They occupy two of three featured cards. Their source repositories stay private. The server uses no GitHub credentials. New private repositories never appear automatically.

For the remaining featured card and up to six other projects, the site ranks original public repositories by topics, a secure demo link, description, language, stars and forks. A newer push breaks a tie. Forks, archived repositories, empty projects and templates are excluded. Use **About → Topics** on GitHub for optional control without editing this site.

- `portfolio-featured` gives a project first priority.
- `portfolio-experiment` limits it to experiments unless also featured.
- `portfolio-hidden` excludes it from live selection.

Publish normally on Hashnode. The six newest distinct articles appear with links to their original pages. The sitemap, canonical URLs and JSON-LD identify the public project pages. The homepage lists the same projects and articles in its HTML and structured data.

Use Node 22.18+ or 24. Run `npm ci`, `npm test` and `npm run build` to validate a change. After `npm start`, check the HTML at `/`, `/projects/macdrop`, `/projects/crossflow`, `/sitemap.xml` and `/robots.txt`.
