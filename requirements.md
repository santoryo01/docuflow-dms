# DocuFlow DMS — Product Requirements

## Product Goal

Deliver a polished, responsive Document Management System using HTML5, CSS3, and Vanilla JavaScript.

## Required Experience

- Split-screen login and registration with blue gradient information panel.
- Responsive application shell with collapsible sidebar, global search, notifications, profile menu, and role-aware navigation.
- Dashboard KPI cards for total documents, pending approvals, approved documents, rejected documents, and total users.
- Recent uploads, recently modified documents, pending activity, activity timeline, and classification chart.
- Document upload with drag-and-drop, accepted file types, metadata validation, progress feedback, and IndexedDB attachment persistence.
- Document management table with search, filters, sorting, bulk selection, detail view, download, edit, and delete confirmation.
- Categories CRUD for administrators, with colored labels and document counts.
- Approval workflow with approve, reject, revision-request actions and comments; actions update document state and history.
- Version history with replacement upload metadata, historical versions, download and restore behavior.
- User management and access-control views for administrators; role filters, status changes, and permission matrix.
- Settings view with profile/preferences and, for administrators, a clear-workspace action.
- Toast notifications, modals, loading states, empty states, and responsive mobile layouts.

## Roles

- **Administrator:** full access.
- **Manager / Approver:** dashboard, documents, approvals, versions, settings; can review workflow items.
- **Regular User:** dashboard, documents, upload, versions, settings; can manage their own eligible records.

Unauthorized navigation items are hidden and guarded in application logic.

## Data & Persistence

Use LocalStorage for users, documents, categories, approvals, versions, activity logs, settings, and the current session. Use IndexedDB for file Blobs. The initial workspace is empty; registration of the first account creates an Administrator.

## Technical Boundaries

- No React, Vue, Angular, or other JavaScript frameworks.
- Static frontend; no managed database or server is needed for local use.
- Use Chart.js and Lucide Icons from CDN when available, with reasonable fallback behavior.
- Preserve the blue-and-white SaaS visual language specified by the user.
