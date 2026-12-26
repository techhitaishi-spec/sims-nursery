# SIMS College of Nursing

The official website of SIMS College of Nursing, Guntur, part of the SIMS Group of Institutions. This is an independent project: it shares the SIMS look, but not the code, repository or hosting of any other SIMS website.

Built with Next.js, React and TypeScript, with plain CSS and no animation libraries.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Pages

| Page | Address |
| --- | --- |
| Home | `/` |
| About the College | `/about` |
| Programs | `/programs`, `/programs/bsc-nursing`, `/programs/gnm` |
| Learning Environment | `/learning-environment` |
| Activities & Events | `/activities` |
| Gallery | `/gallery` |
| Facilities & Infrastructure | `/facilities` |
| Admissions | `/admissions` |
| Faculty & Teachers | `/faculty` |
| Contact | `/contact` |

Unknown addresses show a custom 404 page.

## Where to change things

| To change | Edit |
| --- | --- |
| Phone, email, address, menus, social links | `src/data/site.ts` |
| Courses, eligibility, subjects | `src/data/programs.ts` |
| Photo descriptions and categories | `src/data/photo-catalog.json` |
| Page text and layout | `src/app/<page>/page.tsx` |
| Colours and fonts | `src/styles/base.css` |
| Animations | `src/styles/motion.css` and `src/components/MotionRoot.tsx` |

Social icons stay hidden until real profile links are added to `src/data/site.ts`.

## Photos

`public/images` holds web-sized copies of the college photographs, in up to four widths each. The camera originals are not stored here. Outside the Gallery page, each photo is used only once; `npm run test:site` reports any repeat. Look-alike shots carry `"gallery": false` in the catalog so the Gallery does not show them. To add photos, list them in `src/data/photo-catalog.json`, then run:

```bash
npm run photos -- /path/to/originals
```

## Turn on enquiry emails

The admission and contact forms check every field in the browser and again on the server. Until email delivery is set up, the visitor is told clearly that nothing was sent and is offered a ready-written email instead.

To deliver enquiries automatically, create a [Resend](https://resend.com) account, verify the college domain, and set these variables in Vercel under Settings, Environment Variables (see `.env.example`):

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | The key from Resend |
| `ENQUIRY_FROM_EMAIL` | A sender on your verified domain |
| `ENQUIRY_TO_EMAIL` | The admissions inbox |

Redeploy after saving them.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New, Project** and import the repository.
3. Keep the detected settings (Framework: Next.js) and choose **Deploy**.
4. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` to it and redeploy, so search and sharing links use it.

## Check before publishing

```bash
npm run typecheck
```

```bash
npm run build
```

With the site running (`npm start`), this checks every page, link and photo:

```bash
npm run test:site -- http://localhost:3000
```
