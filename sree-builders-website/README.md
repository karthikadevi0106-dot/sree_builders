# SREE BUILDERS Website

A responsive React + Vite frontend and Express backend for SREE BUILDERS. The visual direction is inspired by the clean, conversion-focused layout of the Hire & Build reference, while using original SREE BUILDERS branding and content.

## Included

- Responsive home page with utility bar and navigation
- Hero section and working enquiry form
- About, services, project gallery, benefits and construction process sections
- Pricing / estimate enquiry section (does not invent a per-square-foot rate)
- Service locations, FAQs, contact CTA and footer
- Express API with enquiry validation
- Optional MongoDB Atlas persistence

## Requirements

- Node.js 18 or later
- npm

## Run the backend

Open a terminal in the project folder:

```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

## Run the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Enable permanent enquiry storage with MongoDB Atlas

1. Create a MongoDB Atlas cluster and database user.
2. Copy `backend/.env.example` to `backend/.env`.
3. Replace the example `MONGODB_URI` with your real Atlas connection string.
4. Keep `.env` private; do not upload it to GitHub.
5. Restart the backend.

Without `MONGODB_URI`, the API accepts enquiries into temporary in-memory storage. Those enquiries are lost when the backend restarts. For real customer use, configure MongoDB and deploy the backend with environment variables.

## Optional frontend API URL

For local development, the frontend defaults to `http://localhost:5000`. For deployment, create `frontend/.env` with:

```bash
VITE_API_URL=https://YOUR-BACKEND-DOMAIN
```

Then rebuild the frontend.

## Before publishing

- Replace illustrative stock photos in `frontend/src/App.jsx` with SREE BUILDERS' actual project photos.
- Confirm the exact services, company description and service areas.
- Add genuine testimonials only after customer approval; no fabricated reviews are included in this project.
- Add the company's real email, office address, social profile URLs and business registration details if desired.
- Confirm the phone number and WhatsApp number before launch.
- Configure HTTPS, MongoDB, deployment environment variables and production CORS settings.

## Main files

```text
sree-builders-website/
├── frontend/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md
```
