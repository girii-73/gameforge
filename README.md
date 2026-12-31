<div align="center">
  <img src="./src/app/icon.svg" width="72" height="72" alt="">
  <h1>GameForge</h1>
  <p><strong>A one-day Unity game development event by IEEE SSIT Sairam</strong></p>
  <p>
    <a href="https://gameforge-ssit.vercel.app/">Live website</a> ·
    <a href="https://gameforge-ssit.vercel.app/#venue">Venue</a> ·
    <a href="https://gameforge-ssit.vercel.app/#faq">FAQ</a>
  </p>
</div>

GameForge brings engineering students to Sri Sairam Engineering College to learn Unity with game developers **Vigneshwara K** and **Tharun Venkata Sai**. Beginners are welcome.

This repository contains the event website. Students can explore the programme, meet the mentors, check what to bring, and review the registration terms.

## Event details

| | |
| --- | --- |
| Date | Thursday, 21 January 2027 |
| Reporting time | 9:00 AM IST (provisional) |
| Venue | Apple Hall, Sri Sairam Engineering College |
| Organiser | IEEE SSIT Sairam |
| Admission | Free for engineering students from any college |

## Explore the site

- **Main Quest** — Flip the quest card to switch between event logistics and session highlights.
- **Countdown** — See how long remains until check-in, calculated from the reporting time in India.
- **Registration** — Review the terms before continuing to the official Google Form when registration opens.
- **Command console** — Press `/` and enter `/help` to see the commands. Try `/weather snow`, `/time set day`, or `/tp mentors`.

The site uses **Next.js 16 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS 4**. The homepage is prerendered so event details appear before JavaScript finishes loading. The pixel background starts as a static CSS pattern. On capable desktops, the site waits for idle time before enabling WebGL and cursor effects. It respects reduced-motion and data-saving preferences.

## Run locally

Use Node.js 24 and npm. No environment variables are required for local development.

```bash
git clone https://github.com/girii-73/gameforge.git
cd gameforge
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The first build needs network access to fetch the fonts configured in [layout.tsx](./src/app/layout.tsx).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create a production build and run TypeScript checks |
| `npm start` | Serve the production build locally |

## Update the event

Start with [`src/content/event.ts`](./src/content/event.ts). It holds the event copy, mentor profiles, venue details, FAQs, terms, and social links.

| Change | Where to edit |
| --- | --- |
| Organiser | `organiser` supplies the name used across the site and metadata. |
| Event date | `targetIso` drives the countdown, formatted dates, and social preview. Keep the explicit UTC offset. |
| Reporting time | Update `targetIso` and the written time in the countdown label, event details, logistics, FAQ, and terms. |
| Mentor photos | Put images in [`public/mentors/`](./public/mentors/) and update `mentors.items`. |
| Hero and branding | Edit [HeroSection.tsx](./src/components/sections/HeroSection.tsx), [globals.css](./src/app/globals.css), and the [organiser logo](./public/logos/ieee-ssit-sairam.png). |
| Optional effects | Adjust device and network checks in [useEnhancedEffects.ts](./src/hooks/useEnhancedEffects.ts). |

### Open registration

1. Set `registration.formUrl` to the public Google Form link and set `registration.todo` to `false`.
2. Run the site locally and select **Register**. Scroll to the end of the terms and check that the agreement box becomes available.
3. Verify the final link points to the intended form before publishing.

An empty `formUrl` keeps the final button disabled and displays **Registration opens soon**. The website itself does not collect form responses.

## Deploy on Vercel

Import the repository into Vercel with the Next.js preset. If you deploy to a different domain, set `NEXT_PUBLIC_SITE_URL` to its full URL so social previews use the correct host. Otherwise the site uses `meta.siteUrl`.

Before publishing, run `npm run lint` and `npm run build`. Check the countdown, mobile menu, and registration dialog in the preview deployment.

## Credits and licence

Organised by **IEEE SSIT Sairam** · [Instagram](https://www.instagram.com/ieee_ssit_sairam/) · [LinkedIn](https://www.linkedin.com/company/ieee-ssit-sec/)

Website developed and maintained by [Giriprasad K](https://www.linkedin.com/in/girii73/). The source code is available under the [MIT License](./LICENSE).

The visual design is inspired by Minecraft. GameForge is independent of Mojang and Microsoft.
