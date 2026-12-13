# David Khadka — Portfolio

A responsive personal portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. The content focuses on confirmed skills, projects, hackathon recognition, and province representation.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and fill in the services you plan to use.
3. Start the development server with `npm run dev`.

## Update portfolio content

- `src/lib/portfolio-content.ts` — name, biography, skills, projects, recognition, journey, social links, and media entries.
- `public/` — place approved photographs and video files here, then add their paths and descriptions to the `media` list in `portfolio-content.ts`.
- `src/config/site.ts` — site title, description, canonical URL, and social metadata.

The supplied portrait, WASTRIKA event photos and video, Sayapatri event clips, Kyapture teaser, and logo are in `public/media/`. The LinkedIn link uses David's supplied public profile URL. Add new project URLs and dates only when David provides them.

## Checks

- `npm run type-check` runs TypeScript.
- `npm run lint` runs ESLint with Next's `core-web-vitals` rules.
- `npm run build` builds for production; it also runs lint and type checks.

## Contact form

The form posts to `/api/contact`. That endpoint saves each submission to MongoDB, then tries to email a notification through Resend. If the email fails, the submission is still saved and readable at `/admin/contacts`.

## Admin

`/admin` is a sign-in protected panel for contact submissions, projects, experience and analytics data. Credentials are managed with these scripts, which read `ADMIN_EMAIL`, `ADMIN_PASSWORD` and optionally `ADMIN_NAME` from `.env.local` or the shell:

- `npm run seed` creates the first admin account. It never deletes data.
- `npm run update-admin` changes the existing admin's email, password or name.
- `npm run test-login` checks whether the credentials would be accepted.

## Deployment (Vercel)

Set these in the Vercel project under Settings → Environment Variables:

| Variable | Needed for |
| --- | --- |
| `MONGODB_URI` | Contact form and admin panel. Allow Vercel's IP ranges (or 0.0.0.0/0) in MongoDB Atlas network access. |
| `NEXTAUTH_SECRET` | Admin sign-in. Required in production. |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | Contact email notifications. |
| `CONTACT_FROM_EMAIL` | Optional sender on a domain verified in Resend. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap and social previews. Falls back to the Vercel production domain. |
| `NEXTAUTH_URL` | Optional on Vercel. Set it to the production URL if sign-in redirects to the wrong host. |

The full-size source clips are excluded by `.gitignore` and `.vercelignore`; the site uses the compressed `-web.mp4` copies and `team-on-stage.mp4`.

The `/cv` page is a printable working profile. It intentionally asks for confirmed education, dates, and any additional experience or certifications before it is presented as a complete CV.
