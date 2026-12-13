# Plantera House — Content Administration Guide

## Overview

This guide explains how to update website content without editing page code.
All content is controlled through JSON files in the `content/` folder.

> **Important:** This website is a company profile and marketing platform.
> Do NOT add shopping cart, checkout, payment, or ordering features.
> Always use verified Plantera House information. Use `[DATA NEEDED]` for missing data.

---

## Folder Structure

```
plantera-house/
├── index.html              ← Main website file (do not edit for routine content)
├── content/
│   ├── site-config.json    ← Business info, contact details, navigation, highlights
│   ├── innovations.json    ← All innovation records
│   ├── plants.json         ← All plant records
│   └── greenhouse.json     ← Greenhouse overview, facilities, hydroponic, conditions
├── images/                 ← All images go here
│   ├── placeholder-*.svg   ← Auto-generated placeholders (replace with real photos)
│   └── ...                 ← Your uploaded photos
└── CONTENT-GUIDE.md        ← This file
```

---

## Running the Website Locally

**Method 1 — Python (if installed):**
```bash
cd plantera-house
python -m http.server 8080
# Open http://localhost:8080
```

**Method 2 — Node.js (if installed):**
```bash
npx serve .
# Open the displayed URL
```

**Method 3 — VS Code Live Server Extension:**
Right-click `index.html` → Open with Live Server

> **Note:** Opening `index.html` directly (double-click) may cause the JSON
> content files to fail loading due to browser CORS restrictions on `file://`
> URLs. The site shows embedded defaults in this case. Use a local server.

---

## Content Files Reference

### 1. `content/site-config.json` — Business & Contact Information

```json
{
  "business": {
    "name": "Plantera House",
    "whatsappNumber": "+62 812-XXXX-XXXX",        ← Real WA number with country code
    "whatsappLink": "https://wa.me/628XXXXXXXXXX", ← wa.me link (no spaces/dashes)
    "email": "hello@plantahouse.com",
    "instagramUrl": "https://instagram.com/planterahouse",
    "tiktokUrl": "https://tiktok.com/@planterahouse",
    "officialWebsite": ""                           ← Leave empty if none
  }
}
```

**Edit the `about` section** for the About Us page:
```json
{
  "about": {
    "backgroundStory": "Real background story text here...",
    "whoWeAre": "Who Plantera House is...",
    "whatWeDo": "What we do...",
    "mainFocus": "Our main focus...",
    "mainApproach": "Our approach...",
    "vision": "Official vision statement...",
    "mission": "Official mission statement..."
  }
}
```

**Edit `milestones`** for the timeline on the About Us page:
```json
{
  "milestones": [
    { "id": 1, "phase": "Establishment", "year": "2022", "description": "..." },
    ...
  ]
}
```

**Edit `highlights`** for the Why Plantera House section:
```json
{
  "highlights": [
    { "id": 1, "icon": "🌿", "title": "Modern Greenhouse", "description": "Verified description..." }
  ]
}
```

---

### 2. `content/innovations.json` — Innovation Records

Each innovation entry supports:

| Field | Description |
|---|---|
| `id` | Unique number |
| `slug` | URL-friendly name (e.g., `solar-panel-system`) — used in the URL `/our-innovation/solar-panel-system` |
| `published` | `true` to show publicly, `false` to hide |
| `name` | Innovation display name |
| `category` | One of the supported categories |
| `shortDescription` | Short text shown on listing cards |
| `fullDescription` | Full description on the detail page |
| `mainPhoto` | Path to main image (e.g., `images/solar-system.jpg`) |
| `additionalPhotos` | Array of additional image paths |
| `challenge` | Object with `previousCondition`, `identifiedProblem`, `limitations`, `reasonForImprovement` |
| `solution` | Object with `whatItIs`, `whySelected`, `howImplemented`, `affectedArea`, `howItWorks` |
| `benefits` | Array of benefit objects: `{ "icon": "⚡", "text": "Benefit description" }` |
| `technicalInfo` | `{ "enabled": true, "fields": [{ "label": "Material", "value": "..." }] }` |
| `beforeAfter` | `{ "enabled": true, "beforePhoto": "images/before.jpg", "afterPhoto": "images/after.jpg" }` |
| `timeline` | `{ "enabled": true, "steps": [{ "title": "Design", "date": "Jan 2024", "description": "..." }] }` |
| `additionalInfo` | Optional extra text |
| `order` | Display order (lower = first) |

**To add a new innovation:**
1. Copy an existing entry
2. Set a unique `id` and `slug`
3. Fill all fields with verified information
4. Set `"published": true`
5. Save the file — changes appear immediately

**To reorder:** Change the `order` numbers. Lower numbers appear first.

**To delete:** Remove the entry from the array and save.

---

### 3. `content/plants.json` — Plant Records

Each plant entry:

| Field | Description |
|---|---|
| `slug` | URL-friendly name (e.g., `tomato`) |
| `published` | `true` to show publicly |
| `name` | Plant display name |
| `shortDescription` | Short text on listing card |
| `mainPhoto` | Path to main photo |
| `additionalPhotos` | Array of additional photos |
| `description` | Full plant description |
| `growingInformation` | Growing and cultivation information |
| `environmentalRequirements` | Object with `temperature`, `humidity`, `growingEnvironment`, `generalCharacteristics` |
| `additionalInfo` | Optional extra info |
| `order` | Display order |

---

### 4. `content/greenhouse.json` — Greenhouse Information

- `overview` — Main photo, description, purpose, characteristics list
- `facilities` — Array of facility records (name, photo, descriptions)
- `hydroponicSystem` — Overview, support explanation, benefits, photos
- `conditions` — Temperature, humidity, environment, growing environment values

---

## Adding Images

1. Place image files in the `images/` folder
2. Reference them in JSON using: `"mainPhoto": "images/your-photo.jpg"`
3. Use JPEG or PNG for photos, SVG for icons/diagrams
4. Recommended photo sizes:
   - Main/hero photos: 1600 × 900 px minimum
   - Card photos: 800 × 600 px minimum
   - Gallery photos: 1200 × 900 px minimum

---

## Contact Form Integration

The contact form requires a backend service. Options:

**Option A — Formspree (easiest):**
1. Create an account at [formspree.io](https://formspree.io)
2. Create a form and get your Form ID
3. Open `index.html`, find `const FORM_ENDPOINT = '';`
4. Replace with: `const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_ID';`

**Option B — EmailJS:**
1. Create account at [emailjs.com](https://emailjs.com)
2. Follow their integration guide
3. Replace the fetch block with EmailJS call

**Option C — Custom backend:**
Point `FORM_ENDPOINT` to your server's endpoint.

> Until configured, the form validates correctly but shows an integration warning
> and does NOT deliver messages.

---

## Placeholder Reference

| Placeholder | Meaning |
|---|---|
| `[DATA NEEDED]` | Required information not yet provided by administrator |
| `[YEAR]` | A year/date not yet confirmed |
| `[WHATSAPP NUMBER]` | Business WhatsApp number to be configured |
| `[EMAIL ADDRESS]` | Business email to be configured |
| `[INSTAGRAM URL]` | Business Instagram URL to be configured |
| `[TIKTOK URL]` | Business TikTok URL to be configured |

Replace each placeholder with verified, administrator-approved information.
Never publish fictional or guessed content.

---

## Content Rules

1. Use only verified Plantera House information
2. Never invent statistics, dates, company history, or technical specs
3. Use `[DATA NEEDED]` wherever information is missing
4. The website is NOT an e-commerce site — no prices, cart, or orders
5. All contact destinations must be real and verified before publishing
6. Contact form is confirmed successful ONLY when the backend service confirms delivery

---

*Last updated: November 2026*
