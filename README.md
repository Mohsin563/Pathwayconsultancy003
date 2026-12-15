# Pathway Consultancy website (React + Vite)

Content comes from the 30 approved-copy PDFs. Nothing is retyped by hand: `src/content/pages.json` (12 general pages) and
`src/content/countries.json` (18 country guides) are generated from the PDFs.

## Run
    npm install
    npm run dev        # local site
    npm run build      # production build in dist/
    npm run build:single   # ONE self-contained file: dist-single/index.html (double-click to open, or upload as-is to any host)

Routes use HashRouter (`/#/countries/japan`), so the build works on GitHub Pages, Netlify or Vercel with no server setup.

## Where things are
- `src/site.js`          phone numbers, address, navigation, regions, the legal "Important information" text
- `src/pages/`           Home, General (About, Services, service/tour pages, Countries, Contact, Book), Country
- `src/components/`      Layout (nav, footer, WhatsApp button), ui (shared blocks), Forms (enquiry forms)
- `src/content/`         generated JSON from the PDFs

## If the PDF copy changes
    pip install pdfplumber
    python tools/build_content.py <folder-with-the-pdfs> src/content

## Content rules followed (from the PDFs)
No published tour prices, dates or itineraries; no free-consultation claims; no work or study visa services; no approval or
slot guarantees; no invented testimonials or customer counts.

## Folder structure
    pathway-react/
    ├─ index.html                 page shell (fonts, title)
    ├─ package.json, vite*.config.js
    ├─ tools/                     PDF -> JSON scripts (parse_pdfs.py, build_content.py)
    └─ src/
       ├─ main.jsx, App.jsx       entry + all routes
       ├─ site.js                 contact details, nav, regions, legal text
       ├─ hooks.js                scroll reveal, SEO titles, counters
       ├─ styles.css              the whole design system
       ├─ content/                pages.json + countries.json (generated from the PDFs)
       ├─ components/             Layout.jsx, ui.jsx, Forms.jsx
       └─ pages/                  Home.jsx, General.jsx, Country.jsx

## Pages (29 routes)
    /  /about  /services  /services/visit-visa  /services/business-visit-visa
    /services/visit-visa-appointments  /services/business-visa-appointments
    /group-tours  /private-tours  /countries  /countries/<18 country guides>
    /contact  /book-consultation
