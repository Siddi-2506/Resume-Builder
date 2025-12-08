
# Resume Builder

A responsive React resume builder with multiple templates, live preview, and a simple JSON-backed API for saving resumes.

**Project:** `resume-builder`

**Quick summary:**
- **What it does:** Lets users create, preview, and save resumes using several built-in templates.
- **Backend:** Uses the included `db.json` (and `server.js`) as a simple JSON-backed API for persisting resumes.

**Features**
- **Multiple Templates:** Several resume templates (Creative, Elegant, Minimal, Modern, Professional, A4 wrapper) are available in `src/components/templates`.
- **Live Preview:** Real-time preview components (`ResumePreview.jsx`, `ResumePreviewAlt.jsx`, `ResumePreviewClassic.jsx`) show changes as you edit.
- **Form Editor:** `ResumeForm` (and `ResumeEditor.jsx`) provide structured fields to build a resume.
- **Save & Load:** Saved resumes persist to `db.json` via the included backend (see JSON server section).
- **Pages:** Includes `Home`, `About`, `Contact`, `Gallery`, `Auth`, `SavedResumes` and `ResumeEditor` pages for a small multi-page app experience.
- **Print / A4 Ready:** An A4 wrapper component (`ResumeA4Wrapper.jsx`) helps produce print-ready resumes.

**Tech stack**
- **Frontend:** React + Vite
- **Mock backend / data store:** `db.json` (JSON file) and `server.js` (simple Node server). Optionally `json-server` can be used.
- **Bundler/Dev server:** Vite (dev server and build scripts available in `package.json`).

**Prerequisites**
- Node.js (v16+ recommended)
- npm (or yarn)

**Install & run (recommended)**
1. Open PowerShell in the project folder:

```powershell
cd "c:\Users\siddi\OneDrive\Desktop\Full stack project\resume-builder"
npm install
```

2. Start the frontend dev server:

```powershell
npm run dev
```

3. In a separate terminal start the provided backend server (two options):

- Option A — run the included Node server (if present and configured):

```powershell
node server.js
```

- Option B — use `json-server` to serve `db.json` (useful if you prefer a quick mock API):

```powershell
npx json-server --watch db.json --port 3001
```

Note: Check your terminal output for the ports used. Vite typically runs at `http://localhost:5173` by default; the backend may run on `http://localhost:3000` or `http://localhost:3001` depending on your choice.

**Build for production**

```powershell
npm run build
npm run preview
```

**API / JSON server details**
- The project contains `db.json` at the repo root. This file stores saved resumes and any seed data.
- `server.js` is included as a simple server that reads/writes `db.json` (run with `node server.js`).
- If you prefer `json-server`, run `npx json-server --watch db.json --port 3001` and it will provide standard REST endpoints (`/resumes`, etc.).

**Useful files & locations**
- Frontend entry: `src/main.jsx`
- Main app component: `src/App.jsx`
- Resume editor page: `src/pages/ResumeEditor.jsx`
- Resume preview components: `src/components/ResumePreview.jsx` and variants
- Templates: `src/components/templates/`
- Mock DB: `db.json` (root)
- Simple backend: `server.js` (root)

**Development tips**
- Open two terminals: one for the frontend (`npm run dev`) and one for the backend (`node server.js` or `json-server`).
- If API calls use a specific port, ensure the frontend points to that port. Inspect `src/api/api.js` to confirm the base URL used for API requests.
- To add a new template, create a component under `src/components/templates` and add it to the template selector in the editor.

**Where to look next**
- To change saved-resume endpoints or adjust persistence, edit `server.js` (or replace with a real backend).
- To tweak the A4 print layout, edit `src/components/templates/ResumeA4Wrapper.jsx` and `ResumeA4Wrapper.css`.
