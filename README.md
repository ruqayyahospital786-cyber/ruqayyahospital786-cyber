# Ruqayya Medical Center

Marketing website for **Ruqayya Medical Center**, a multi-specialty hospital at 103 C-2, Punjab Government Employees Cooperative Housing Society (PGECHS) Phase 1, near WAPDA Town, Lahore.

Patients can read services, meet the consultant panel, request an in-person or online appointment over WhatsApp, and reach 24/7 emergency without installing anything.

## What this site is for

Aggregator apps (Marham, oladoc) currently own the hospital’s public face. This site is the hospital’s own brand: named specialists, a neighbourhood address, a phone that is also WhatsApp, and pages Google can rank for “emergency PGECHS / WAPDA Town”.

Booking is WhatsApp-first to **0320 9400020** or **0300 9400020**, with **ruqayyahospital786@gmail.com** as backup. The hospital voice line for emergency remains **0300 9400020**. Nothing is stored on the server.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:4327](http://localhost:4327).

```bash
npm run build
npm start
```

## Free hosting and a free domain (Vercel)

The hospital is not paying for this project, so the stack stays on **Vercel Hobby** (free) plus Vercel’s **free `*.vercel.app` address**.

1. Create a free account at [vercel.com](https://vercel.com) (GitHub login is easiest).
2. Push this repo to GitHub (or GitLab / Bitbucket).
3. In Vercel: **Add New Project** → import the repo → Framework Preset **Next.js** → Deploy. Do not add environment variables.
4. The live URL will look like `ruqayya-medical-center.vercel.app`. That URL is real HTTPS, worldwide CDN, and enough to print on a visiting card.
5. Optional nicer slug: Project → Settings → Domains → add `ruqayyamedical.vercel.app` if it is free, or rename the Vercel project so the default subdomain reads cleanly.

There is **no trustworthy free `.pk` / `.com` registrar** anymore (Freenom is gone). A custom name such as `ruqayyamedical.pk` costs money later. Until then, use the Vercel subdomain. When a domain is bought, add it in Vercel → Domains (still free SSL).

### What stays free on this architecture

| Need | How we cover it for $0 |
| --- | --- |
| Hosting + HTTPS | Vercel Hobby |
| Domain | `*.vercel.app` |
| Appointments | WhatsApp to 0320 9400020 or 0300 9400020 |
| Phone | `tel:` links |
| Maps | Google Maps embed |
| Email inbox | mailto: ruqayyahospital786@gmail.com |
| Database / auth | None |

Hobby limits (bandwidth and build minutes) are far above a hospital brochure site.

## After it is live (also free)

- Create or claim the **Google Business Profile** for Ruqayya Medical Center and point it at the Vercel URL.
- Post the WhatsApp number and the site on the hospital’s Facebook / Instagram.
- Ask reception to reply to website WhatsApps the same way they answer the phone.
- Street, reception, OPD, digital X-ray, Hafiz Medicos, ward, and consultant portraits live in `public/media/` and `public/brand/`.

## Content notes

- Address on this site: **103 C-2, Punjab Government Employees Cooperative Housing Society (PGECHS) Phase 1, near WAPDA Town, Lahore**.
- Consultant panel (as supplied): Prof. Dr. Waseem Iqbal; Dr. Mohammad Akmal Shafiq (MBBS, FCPS, CHPE; Professor of Surgery); Dr. Waqas Ahmad Bhullar; Dr. Shazia Ali; Dr. Asim Suhail; Ms. Najma Badar; Dr. Faisal (DPT, MS Orthopedic Manual Therapy, PGD Pain Management); Dr. Sana Ali (DPT, MS Musculoskeletal Physical Therapy); Dr. Mehwish Ashfaq (DPT Riphah, ex House Officer Ghurki Trust Teaching Hospital).
- **Hafiz Medicos** is the owner-run ground-floor pharmacy. **Chughtai Lab** is the pathology collection partner at reception.
- Clinic times on aggregator sites drift. The site tells patients to confirm with reception rather than inventing a timetable.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui. No paid APIs.
