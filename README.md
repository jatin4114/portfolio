This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Contact Form (EmailJS)

Create a `.env.local` file in the project root and add your EmailJS keys:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID=your_autoreply_template_id
```

The EmailJS template should include these variables:

- `from_name`
- `from_email`
- `message`
- `to_email`

For auto-reply, use the same variables. Set `to_email` to the sender address.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Content workflow

- **Projects** live in `constants/portfolio.ts`. Each card plays `preview` (a short muted loop) while it's on screen; the case-study overlay plays `video` with controls. Files go in `public/videos/` (`<slug>.mp4`, `<slug>-loop.mp4`, `<slug>-poster.jpg`). Add `live` once a demo is deployed and the case study shows an "Open live demo" button.
- **Draft content:** entries marked `draft: true` (certifications, education, achievements, some FAQ answers) show in dev with a DRAFT badge and are hidden in production builds. Replace the placeholder text, then remove `draft: true`. Set `NEXT_PUBLIC_SHOW_DRAFTS=1` to preview drafts in a production build.
- **GitHub section:** fetched at build time and revalidated daily. Set `GITHUB_TOKEN` (a fine-grained token with public read access is enough) to also show the 12-month contribution calendar.
