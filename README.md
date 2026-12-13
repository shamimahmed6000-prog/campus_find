# Campus Find — University Lost & Found Portal

A responsive lost-and-found portal built with plain HTML, CSS, and vanilla JavaScript. The app code is consolidated into `index.html`, `style.css`, and `script.js`. User accounts, posts, claim requests, and the current session are stored in the browser's `localStorage`; no server or package manager is required.

An optional Node.js/MySQL starter is also included. It serves the existing front end, provides a database health endpoint, and defines a matching schema. The front end is not connected to the API yet, so its data continues to use browser `localStorage`.

## Features

- Student registration and login, plus a seeded administrator account.
- Lost/found posts with optional image uploads (stored as Base64, maximum 1 MB) and moderator approval.
- Public browsing with live search, category/type/date/location filters, and newest/oldest sorting.
- Interactive campus map pins with live lost/found counts and direct location filtering.
- Item detail pages with owner-excluding, duplicate-protected claim requests.
- Student dashboard for posts, claims, and received claim proofs.
- Admin tools for post and claim decisions, user listings, and post moderation.
- Shared responsive footer with a daily safety tip, returned-item counter, collection details, and back-to-top control.
- Rules and FAQs covering posting, claims, verification, and collection.
- Responsive layouts, accessible labels, status badges, confirmation prompts, and toast notifications.
- Eight sample approved posts across multiple campus places are added on the first browser visit.

## Files and routes

```text
campus-find-main/
├── .gitignore
├── index.html
├── style.css
├── script.js
├── server.js
├── schema.sql
├── package.json
├── .env.example
├── README.md
└── images/
    └── logo.svg
```

The application uses hash routes: `#/home`, `#/items`, `#/item/{id}`, `#/post-item`, `#/login`, `#/dashboard`, `#/admin`, and `#/faq`. Browse filters and post editing accept query values in the hash (for example, `#/items?q=keys` or `#/post-item?id=...`).

## How to run

Open `index.html` directly in a modern browser, or open this folder in VS Code and use Live Server. Data belongs to the browser profile and origin in which the site is opened. Clearing site data removes the demo accounts and posts; reloading then seeds them again.

## Optional Node.js and MySQL starter

1. Install Node.js and MySQL.
2. In MySQL Workbench or the MySQL CLI, run `schema.sql`.
3. Copy `.env.example` to `.env` and set your MySQL connection values. Do not commit `.env`.
4. Run `npm install`, then `npm start`.
5. Open `http://localhost:3000`. Check `http://localhost:3000/api/health` for the database connection status.

This starter does not migrate browser data or replace localStorage; the existing site keeps its current behavior.

## Demo administrator login

- Email: `admin@uni.edu`
- Password: `admin123`

This is a front-end demonstration, not production authentication: passwords and all portal data are stored locally in the browser and are not protected from inspection or modification.

Footer collection hours can be edited in `FOOTER_CONFIG` in `script.js`; project credits are configured in `PROJECT_CREDITS`.

## Team

- Shamim Ahmed
- Shaifuzzaman Ratul
- Sayed Asadur Rahman

## Locations

The shared DIU campus place catalog is in `script.js`. It groups the locations under Academic Buildings, Offices & Services, Food, Residential Halls, Outdoor & Recreation, Gates & Transport, and Others. Each place has a stable ID and editable percentage coordinates (`x`, `y`) for the optional `images/campus-map.png` background. That optional map file is not included; without it the app displays the location-group view. Library and Mosque are marked unverified until their exact names and locations can be confirmed.

Lost posts can select up to three catalog places; Found posts select one place and where the item is currently kept. Existing free-text locations are migrated to a matching catalog place when possible, or to “Not sure” when they cannot be matched. Browse filters and map pins use these IDs, so place labels can be edited without breaking stored posts.

## Responsive design

The layout is mobile-first and supports 320px phones through 1920px+ monitors. Breakpoints are 640px (tablet/small screens), 900px (desktop navigation and wider layouts), and 1200px (large-screen containers and the two-column home hero). Item grids auto-fit available space, mobile filters collapse behind a button, and wide admin tables scroll within their own container.
