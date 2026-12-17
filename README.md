# AI-Resume-Analysis

The Deligence Technologies careers portal: candidates browse open positions and apply either by
uploading a PDF résumé or by filling in a detailed form, and every application is sent to a
Make.com webhook.

![Node](https://img.shields.io/badge/node-20.19%2B%20%7C%2022.12%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1-5A29E4?logo=axios&logoColor=white)
![License](https://img.shields.io/badge/license-proprietary-lightgrey)

## Overview

A single-page React app with no backend of its own. Job openings are defined in
[`src/jobs.js`](src/jobs.js) and rendered as cards; opening one shows the full description next to
an apply panel. A candidate applies with a PDF résumé (multipart upload) or a manual form (JSON),
and the app posts the submission straight from the browser to a Make.com webhook configured in
[`src/config.js`](src/config.js).

This repository is only the front end. Nothing in it parses or analyses the résumé; whatever
happens after the webhook receives a submission is defined in the Make.com scenario, not here.

## How it works

```mermaid
flowchart LR
    B[Browser] --> R[React SPA<br/>Vite]
    R --> J[(src/jobs.js<br/>static job list)]
    R -- multipart: resume PDF --> W1[Make.com webhook<br/>resumeUpload]
    R -- JSON: form fields --> W2[Make.com webhook<br/>manualApplication]
```

- `App.jsx` holds all state: the selected job and which modal is open. There is no router; the
  job list and the job detail view are swapped in place.
- **Apply Now** opens a chooser, then either the résumé modal or the manual form.
- The résumé upload sends `resume`, `jobId`, `jobTitle` and `department` as `multipart/form-data`.
- The manual form sends every form field plus `jobId`, `jobTitle`, `department` and
  `submittedAt` as JSON.
- Both webhook URLs live in `src/config.js`; at present both point to the same Make.com webhook.

## Features

- **Job board** — hero section and a responsive grid of open positions with department, location,
  employment type and experience.
- **Job detail** — about the role, responsibilities, required and preferred skills,
  qualifications, benefits and a company-culture block, beside a sticky apply panel.
- **Résumé application** — drag-and-drop or file picker, PDF only, 5 MB limit, checked in the
  browser before upload.
- **Manual application** — personal, professional and links sections, with required-field and
  email-format validation in the browser.
- **Confirmation** — a success modal after either kind of submission.

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 (JavaScript / JSX) |
| Build | Vite 8, `@vitejs/plugin-react` 6 |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Animation and icons | Framer Motion 12, react-icons 5 (Font Awesome set) |
| HTTP | Axios 1 |
| Submissions | Make.com webhooks |
| Tooling | npm, ESLint 10 (react-hooks and react-refresh plugins) |

## Getting started

**Prerequisites:** Node.js 20.19+ or 22.12+ (required by Vite 8) and npm.

```bash
git clone https://github.com/DeligenceTechnologies/AI-Resume-Analysis.git
cd AI-Resume-Analysis
npm install
npm run dev
```

| Service | URL |
|---|---|
| Dev server | http://127.0.0.1:5173 |

The dev server binds to `127.0.0.1` on port `5173` ([`vite.config.js`](vite.config.js)).

```bash
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Configuration

The app reads no environment variables. All settings are constants in
[`src/config.js`](src/config.js).

| Key | Current value | Used for |
|---|---|---|
| `webhooks.resumeUpload` | Make.com webhook URL | Résumé (PDF) submissions |
| `webhooks.manualApplication` | Make.com webhook URL | Manual form submissions |
| `app.tagline` | `Co-creating Digital Solutions` | Header and footer |
| `app.maxFileSize` | `5 * 1024 * 1024` (5 MB) | Résumé size limit |
| `app.acceptedFileTypes` | `['application/pdf']` | Résumé type check |
| `contact.email`, `contact.phone`, `contact.linkedin` | — | Footer contact links |

Job openings are edited in [`src/jobs.js`](src/jobs.js): add an object with `id`, `title`,
`department`, `location`, `employmentType`, `experience`, `description`, `responsibilities`,
`requirements`, `preferredSkills` (optional), `education` and `benefits`.

## Usage

1. Open the site and click **Browse Open Positions**, or scroll to **Open Positions**.
2. Click a job card to open its full description.
3. Click **Apply Now** and choose **Apply Using Resume** or **Apply Manually**.
4. Upload a PDF under 5 MB, or fill in the form (fields marked `*` are required).
5. Click **Submit Application**; a confirmation appears once the webhook accepts it.

## Testing

There are no automated tests. The only check is lint:

```bash
npm run lint       # ESLint
```

## Project structure

```
index.html                 Vite entry page
vite.config.js             Dev server host/port and the React plugin
tailwind.config.js         Tailwind content paths, primary palette, Inter font
postcss.config.js          Tailwind and Autoprefixer
eslint.config.js           ESLint flat config
public/                    Favicon and static icons
src/
  main.jsx                 React root
  App.jsx                  Page layout, selected job and modal state
  config.js                Webhook URLs, upload limits, contact details
  jobs.js                  The list of open positions
  index.css                Tailwind layers and small utility classes
  components/              Header, Hero, JobsGrid, CareerCard, JobDescription, ApplyPanel,
                           ApplicationMethodSelector, ResumeModal, ManualApplicationForm,
                           SuccessModal, Footer
```

## Ownership

Developed by **Deligence Technologies**. This is private and proprietary software. All rights
reserved; no licence is granted to use, copy or distribute it.
