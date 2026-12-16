# DocuFlow DMS

A responsive, frontend-only Document Management System built with HTML5, CSS3, and Vanilla JavaScript.

## Run locally

Serve the project directory with any static server. The managed preview uses:

```bash
python3 -m http.server 3000 --bind 0.0.0.0
```

Then open `index.html` in the browser.

## Initial setup

The workspace starts empty. Create the first account through registration; that account becomes the Administrator. Additional registrations become Regular Users.

## Included behavior

- LocalStorage-backed structured workspace data.
- IndexedDB-backed document attachments.
- Hash navigation across dashboard, documents, upload, classification, approvals, versions, users, access control, and settings.
- Role-aware navigation and action guards.
- Users can request new documents or exports from the dashboard; admins can upload requested files or export selected library records and share them with the requester.
- Administrators can clear all local workspace data from Settings.

This is a browser-only application. Authentication and password data are stored locally and are not suitable for production authentication.

## SQLite database

A persistent SQLite database is included at `database/docuflow.db`. Its schema is in `database/schema.sql`.

```bash
npm run db:init
npm run db:check
```

Running `db:init` recreates the clean database with settings and an empty data set. The browser app uses LocalStorage/IndexedDB, while the SQLite database is available for server-side integration.
