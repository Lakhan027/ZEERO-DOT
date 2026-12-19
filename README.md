# ZERO DOT Tech website

Business website for **ZERO DOT Tech** (Start from zero. Grow online.), Jaipur.
Built with Next.js, TypeScript, Tailwind CSS and Framer Motion. Leads are saved in **Supabase**,
emails go out with **Resend**, and the site is hosted on **Vercel**.

---

## What is inside

| Page | Address | What it does |
| --- | --- | --- |
| Home | `/` | Hero with animated WhatsApp chat, services, business types, packages, how it works, sample work, founder, quick enquiry form |
| Services | `/services` | One section per service: what it is, who it is for, what the business gets |
| Price Calculator | `/pricing` | Live price estimate. "Send me this quote" opens the contact form already filled in |
| Our Work | `/work` | Portfolio cards (from one data file) |
| Hotel demo | `/demo/hotel` | Rooms, menu, WhatsApp booking with total price |
| Clinic demo | `/demo/clinic` | Open-now status, time slots, chat assistant |
| Restaurant, shop, coaching, gym, real estate, travel, wedding, CA demos | `/demo/<name>` | Each has its own design and feature (veg-filter menu, bag with free delivery, fee and scholarship calculator, live gym meter and BMI, EMI calculator, tour planner, wedding budget builder, document checklist) |
| About | `/about` | About Lakhan Sharma |
| Contact | `/contact` | Smart contact form + phone, email, LinkedIn, WhatsApp |
| Privacy | `/privacy` | Privacy policy |
| Admin | `/admin` | Password-protected list of leads (status, notes, call/WhatsApp/email, CSV export) |

Also: AI chat assistant (Google Gemini, optional), floating WhatsApp button on every page, custom 404 page, `sitemap.xml`, `robots.txt`,
share picture (Open Graph), favicon, Google business info (JSON-LD), optional Google Analytics.

---

## Change text and prices (no coding needed)

All the words, prices and details live in **`src/content/`**. Open a file, change the text
between the quotes, save. That's it.

| File | What you can change |
| --- | --- |
| `site.ts` | Phone, WhatsApp number, LinkedIn, city, SEO title and description |
| `services.ts` | The 8 services: titles, descriptions, benefits, starting prices |
| `businessTypes.ts` | Business types list (home page, form, calculator) |
| `packages.ts` | Basic / Standard / Premium prices and features, monthly plans |
| `pricing.ts` | Price calculator rates, budget options |
| `process.ts` | "How it works" steps and common questions |
| `projects.ts` | Portfolio projects. **To add a client project, copy one block and edit it.** Newest at the top. |

Your email address is not in these files; it comes from `CONTACT_EMAIL` (see step 3).

### English and Hindi (language switch)

The **EN | हिं** switch in the header changes the whole website between English and Hindi. The choice is remembered for a year.

- **All Hindi text is in one file: `src/i18n/hi.ts`.** On the left is the English text, on the right the Hindi. Change the Hindi freely.
- When you change an English text anywhere in the site (for example a price description in `src/content/`), also change its English side in `hi.ts`, or the Hindi page will show the English until you do. While you run `npm run dev`, any text without a Hindi version is listed in the terminal as `[i18n] no Hindi for: ...`.
- Keep placeholders like `{name}` or `{price}` exactly as they are.
- Not translated (English only): the sample websites under `/demo`, the admin panel, the privacy page, the emails and the page titles Google shows.
- The AI chat assistant replies in the visitor's language (Hindi, Hinglish or English) and starts in the language they chose on the site.
- **Rajasthani (trial).** There is a third button, **राज**. Its text is in `src/i18n/raj.ts` (Jaipuri / Dhundhari style). Right now only the **Home page** is translated; every other page shows Hindi until its text is added to `raj.ts`. A Rajasthani speaker should read and correct it before you promote it. If you do not want it yet, remove the `raj` line in `src/components/LangSwitch.tsx`.
- **Mumbai style (trial).** The **मुं** button shows friendly Mumbai-street Hindi ("अपुन", "फ़टाफ़ट", "मस्त"). Its text is in `src/i18n/mum.ts`, and like Rajasthani only the **Home page** is done so far; other pages show normal Hindi. Keep it light and friendly, and have someone from Mumbai read it before you promote it. To remove it, delete the `mum` line in `src/components/LangSwitch.tsx`.
- The Hindi letters use the Noto Sans Devanagari font, set in `src/app/layout.tsx`.

### Your logo files

The logo (a slanted "ZD" monogram with an orange orbit and dot, the wordmark "ZERO DOT" with an orange ball for the O, and a thin "Tech") is in **`public/brand/`**:

| File | Use it for |
| --- | --- |
| `zero-dot-logo.png` / `.svg` | Wide version for visiting cards, letterheads, anything printed on white (transparent background) |
| `zero-dot-logo-white-bg.png` | Places that need a white background (Word, PowerPoint, quotations) |
| `zero-dot-logo-on-dark.png` / `.svg` | Wide version for dark backgrounds, banners |
| `zero-dot-logo-stacked-on-black.png` | **The centred main logo on black** (social media posts, signboards, presentations) |
| `zero-dot-logo-stacked.png` / `-on-dark.png` | The same centred logo with a transparent or dark-teal background |
| `zero-dot-mark.svg` / `-on-teal.svg` | Only the ZD monogram (phone header, small spaces) |
| `zero-dot-icon-512.png` | **WhatsApp Business profile photo, Google Business profile, Facebook/Instagram profile** |
| `zero-dot-icon.svg` | Small square icon (same as the browser-tab icon) |

The logo is drawn in one place: `scripts/build-brand.mjs`. To change it (colours, thickness, spacing),
edit that file and run `npm run brand`. Every logo file, the browser-tab icon and the iPhone icon are rebuilt.

### Offers

Package prices and the offer are in **`src/content/packages.ts`**:

- Each package has `offerPrice` (what customers pay during the offer) and `regularPrice` (the higher price).
- While the offer is on, cards show the regular price struck through, the offer price, and "Save ₹X · Y% off". A bar at the top of every page announces it.
- The `offer` block at the end of the file controls it: `enabled`, `name` (e.g. "Diwali offer") and `endsOn` (last day, YYYY-MM-DD, India time).
- When the offer ends, the site automatically shows the **regular price** (pages refresh every hour). So set a regular price you will really charge. To end the offer early, set `enabled: false`. To extend it, change `endsOn`.
- The contact form, the "which type do I need" helper and the chat assistant all use the price that is current today.

### Big projects (quotation first)

The site is built for small projects. For bigger ones (school system, marketplace, hospital software...) there is a quotation-first flow:

- **`/big-projects`**: how it works, two example projects, and a free quotation request form.
- **`/big-projects/brief`**: step 2, where the client sends the full project details after liking your quotation.
- All the text is in **`src/content/bigProjects.ts`**: the 4 steps, the two examples (change the "2 to 4 months" timelines to what you really offer, or add a third example), the form options and the 7 brief questions. Hindi for new text goes in `src/i18n/hi.ts`.
- No prices are shown. The chat assistant also never gives a price for big projects; it sends visitors to this page.
- These enquiries reach you like any other lead (email and admin panel). The source page shows `/big-projects` or `/big-projects/brief`, and the email subject starts with **BIG PROJECT**.

### Change the colours or font (theme)

The site uses the **Fresh Teal** theme. All colours are in **`tailwind.config.ts`**:
`brand` is the main teal and `accent` is the coral highlight. Change the hex codes there and the whole site follows.
The font is set in `src/app/layout.tsx` (`Plus_Jakarta_Sans`). Three small places use fixed colours because
they can't read the theme file: `src/lib/email.ts` (emails), `src/app/opengraph-image.tsx` (share picture)
and the logo (`scripts/build-brand.mjs`, then run `npm run brand`).

---

## Setup, step by step

You need [Node.js](https://nodejs.org) version 18.18 or newer (you have v24, which is fine).

### Step 1: Create the database (Supabase, free)

1. Go to <https://supabase.com> → **Start your project** → sign in with GitHub or email.
2. Click **New project**. Name: `zerodot`. Choose a strong database password (save it somewhere safe).
   Region: **Mumbai (ap-south-1)**. Click **Create**. Wait 1–2 minutes.
3. In the left menu open **SQL Editor** → **New query**.
4. Open the file `supabase/schema.sql` from this project, copy everything, paste it in, press **Run**.
   You should see "Success. No rows returned".
5. Open **Project Settings → API** (or **Data API / API Keys**). Copy:
   - **Project URL** → this is `SUPABASE_URL`
   - **service_role** secret key → this is `SUPABASE_SERVICE_ROLE_KEY`

   ⚠️ The service_role key is like a master key. Never put it in the website code, on WhatsApp or on GitHub.
   It only goes in `.env.local` and in Vercel.

The leads table has **Row Level Security** switched on with no public rules, so nobody can read
your leads from a browser. Only your website's server can.

### Step 2: Set up emails (Resend, free up to 3,000 emails/month)

1. Go to <https://resend.com> → sign up.
2. **API Keys → Create API Key** (permission: "Sending access"). Copy it → this is `RESEND_API_KEY`.
3. **Verify your domain** so emails come from `hello@zerodot.tech` and reach customers' inboxes:
   - **Domains → Add Domain** → type `zerodot.tech` → region Mumbai if offered.
   - Resend shows 3–4 DNS records (TXT / MX). Log in where you bought your domain
     (GoDaddy, Hostinger, Namecheap…), open **DNS settings**, and add each record exactly as shown.
   - Back in Resend, click **Verify**. It can take from a few minutes to a few hours.
4. Set `RESEND_FROM_EMAIL=ZERO DOT Tech <hello@zerodot.tech>`.

**Before your domain is verified** you can use `RESEND_FROM_EMAIL=ZERO DOT Tech <onboarding@resend.dev>`.
Then new-lead emails reach you only if `CONTACT_EMAIL` is the same email you signed up to Resend with,
and the customer "thank you" email will **not** be delivered. Verify the domain before going live.

### Step 3: Fill in your settings (`.env.local`)

1. In the project folder, copy `.env.example` and name the copy **`.env.local`**.
   (A `.env.local` with a local test admin password already exists. Just add the missing keys.)
2. Fill in:
   - `CONTACT_EMAIL`: your email (for now `lakhanpurohit27@hotmail.com`, later `contact@zerodot.tech`)
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`: from step 1
   - `RESEND_API_KEY`, `RESEND_FROM_EMAIL`: from step 2
   - `ADMIN_PASSWORD`: a long password only you know (12+ characters)
   - `ADMIN_SESSION_SECRET`: 40+ random characters. Make one with:
     `node -e "console.log(require('crypto').randomBytes(36).toString('base64url'))"`
   - `NEXT_PUBLIC_GA_ID`: optional, your Google Analytics ID (`G-XXXXXXXXXX`). Leave empty for no analytics.

### Step 3b (optional): Turn on the AI chat assistant (Google Gemini)

The "Ask us" chat bubble answers visitors' questions about your services, prices and process in
Hindi, Hinglish or English. When a visitor shares their name and mobile number, it saves them as a
lead (you get the same email, and it shows in `/admin` as "Chat").

1. Go to <https://aistudio.google.com/apikey> and sign in with your Google account.
2. Click **Create API key**, then copy it.
3. Add it to `.env.local` (and to Vercel): `GEMINI_API_KEY=your-key`.
   Optional: set `GEMINI_MODEL` only if you want to force one model. The site uses fast "lite" models and automatically tries the next one if a model is retired, busy or slow.
4. Restart `npm run dev`. On Vercel, **Redeploy**, because the chat bubble is switched on when the site is built.

No key = no chat bubble (the WhatsApp button still works).

Cost: the free tier is enough for a small business site. For heavy use, add billing in Google AI Studio.
Each visitor can send max 20 messages per 10 minutes, to keep costs safe. The assistant learns
from `src/content/`, so when you change a price there, it gives the new price automatically.

### Step 4: Run on your computer

Open a terminal in the project folder:

```bash
npm install
```

```bash
npm run dev
```

Open <http://localhost:3000>. Admin panel: <http://localhost:3000/admin>.

> Without Supabase/Resend keys the contact form still works on your computer. The lead is printed in
> the terminal instead of being saved or emailed. On the live site, keys are required.

Before uploading, check that everything builds:

```bash
npm run build
```

### Step 5: Put it online (Vercel, free)

1. Put the code on GitHub: create a **private** repository at <https://github.com/new>, then in the project folder:
   ```bash
   git init
   ```
   ```bash
   git add .
   ```
   ```bash
   git commit -m "ZERO DOT Tech website"
   ```
   ```bash
   git branch -M main
   ```
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/zerodot-website.git
   ```
   ```bash
   git push -u origin main
   ```
   (`.env.local` is ignored automatically, so your secrets are **not** uploaded.)
2. Go to <https://vercel.com> → sign in with GitHub → **Add New → Project** → pick the repository → **Import**.
3. Before clicking Deploy, open **Environment Variables** and add every line from your `.env.local`
   (same names, same values). Set `NEXT_PUBLIC_SITE_URL` to `https://zerodot.tech`.
4. Click **Deploy**. After about a minute you get a link like `zerodot-website.vercel.app`.
5. Test it: send the contact form, check your email, check Supabase **Table Editor → leads**, log in to `/admin`.

Every time you change something and `git push`, Vercel updates the site automatically.
If you change an environment variable in Vercel, click **Redeploy** for it to take effect.

### Step 6: Connect your domain (zerodot.tech)

1. In Vercel: **Project → Settings → Domains** → type `zerodot.tech` → **Add**. Also add `www.zerodot.tech`.
2. Vercel shows the DNS records to add, usually:
   - an **A** record for `@` pointing to `76.76.21.21`
   - a **CNAME** record for `www` pointing to `cname.vercel-dns.com`
3. Add these in your domain provider's DNS settings (same place as step 2.3). Remove old A records for `@` if any.
4. Wait (minutes to a few hours). Vercel turns on HTTPS (the padlock) automatically.
5. Make sure `NEXT_PUBLIC_SITE_URL=https://zerodot.tech` in Vercel, then redeploy.

### Step 7: Tell Google about the site

1. <https://search.google.com/search-console> → add `zerodot.tech` → verify (Vercel DNS or TXT record).
2. **Sitemaps** → submit `https://zerodot.tech/sitemap.xml`.
3. Create/claim your **Google Business Profile** (Google Maps) for ZERO DOT Tech, Jaipur, and add the website link.

---

## Using the admin panel

- Go to `/admin` and enter `ADMIN_PASSWORD`. You stay logged in for 7 days on that device.
- Newest leads are at the top. Search by name, phone, business or email. Filter by status.
- Change status: **New → Contacted → Demo shown → Won / Lost** (saves straight away).
- Write notes and press **Save notes**.
- **Call**, **WhatsApp** (opens a ready greeting) and **Email** buttons on every lead.
- **Export CSV** downloads the current list for Excel / Google Sheets.
- To log everyone out (e.g. lost phone): change `ADMIN_PASSWORD` or `ADMIN_SESSION_SECRET` in Vercel and redeploy.

---

## How spam is blocked

- A hidden "honeypot" field that only bots fill in.
- Forms sent faster than 2 seconds after opening are ignored.
- Max 5 enquiries per 10 minutes from one internet address, and 3 per hour per phone number.
- All fields are checked again on the server (zod), so the checks cannot be skipped.

---

## For developers

```
src/
  app/
    (site)/          public pages (share header, footer, WhatsApp button, language)
    demo/            sample sites: hotel + clinic, and [slug]/variants/ (one design file per business type)
    admin/           login, leads dashboard, server actions, CSV export
    api/leads/       contact form endpoint
    api/chat/        AI chat endpoint (Gemini + save_lead tool)
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg, apple-icon.tsx, not-found.tsx
  components/        UI pieces (Header, ContactForm, PriceCalculator, ...)
  content/           ALL editable text, prices and data
  i18n/              English/Hindi: hi.ts (all Hindi text), language cookie and switch
  lib/               validation (zod), Supabase, Resend emails, admin auth, rate limit,
                     Gemini client (gemini.ts) and the assistant's knowledge (chatKnowledge.ts)
supabase/schema.sql  database table + security
reference/           the original static HTML site (not used by the build)
```

Scripts: `npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

Notes:
- `src/lib/*` files marked `server-only` never reach the browser (secret keys stay on the server).
- The rate limiter is in memory, so on Vercel each server instance counts separately. It's a speed bump,
  not a wall. For heavy spam, add Vercel's firewall rules or Upstash Redis.
- Animations respect the phone's "reduce motion" setting.

## Sample websites (demos)

Every business type has its own design in `src/app/demo/[slug]/variants/` (for example `GymDemo.tsx`). The prices, menus, plans and tours for each one are written at the top of that file, so change them there. The name, colours and the card shown on the "Our Work" page come from `src/content/demos.ts`. If you add a new block to `demos.ts` without making a design file for it, it uses the simple common template (`DemoSite.tsx`). All names, prices and results on the demos are examples.
