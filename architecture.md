# DocuFlow DMS — Architecture & Design

## Architecture

DocuFlow is a single-page frontend application served as static files. Navigation is URL-hash based (`#view=...`) so every module feels like a page while keeping the shared shell, permissions, and data cache consistent.

- **UI:** HTML5 shell in `index.html`, CSS3 in `css/style.css`, and reusable view renderers in `js/app.js`.
- **Persistence:** Structured records use `localStorage` through `js/storage.js`; binary attachments are stored as Blobs in IndexedDB (`docuflow-files`).
- **Auth:** `js/auth.js` provides browser-session login, registration, logout, role checks, and route protection. It is not production authentication.
- **Charts:** Chart.js is loaded from a public CDN for dashboard analytics, with graceful fallback if unavailable.
- **Runtime:** A plain Python static server is declared through Webdev runtime configuration on port 3000.
- **Routes:** `public/manus-routes.json` lists the shell and module routes for platform inspection.

## Design Direction

Three candidate styles were considered:

1. **Operational Editorial** — a crisp blue SaaS dashboard with editorial spacing, structured tables, and a restrained signal-color system. (0.07)
2. **Soft Glass Command Center** — translucent panels, luminous gradients, and a more atmospheric workspace. (0.04)
3. **Monochrome Records Lab** — near-black and paper-white documentation UI with bright blue annotations. (0.03)

Chosen direction: **Operational Editorial**.

### Design Movement
A modern SaaS operations console influenced by editorial information design: strong hierarchy, calm surfaces, and purposeful accents rather than decorative density.

### Core Principles
- Make document state immediately legible through typography, badges, and compact metadata.
- Keep the main work surface spacious, with density reserved for data tables and activity feeds.
- Use blue as a trustworthy action color, not as ambient decoration.
- Make every state change visible with a toast, timeline entry, or status update.

### Color Philosophy
The palette starts with a deep navy shell (`#172554`) to establish trust and orientation, then opens into a cool near-white canvas (`#f5f7fb`). Cobalt blue (`#2563eb`) signals action and selected context. Green, amber, red, and violet are reserved for document state and workflow meaning, so they stay recognizable at a glance.

### Layout Paradigm
A persistent command rail anchors the left edge, while the top bar behaves like a quiet workbench: page context on the left, global search and user controls on the right. The content canvas uses a wide asymmetric rhythm—hero metrics and primary tables receive the most visual weight, while supporting cards align as a secondary rail.

### Signature Elements
- A small cobalt “D” mark inside a rounded square, repeated in the sidebar and auth panel.
- Soft radial blue light behind key empty states and auth copy, creating depth without illustration.
- Compact metadata rows using uppercase labels and tabular numerals for dates, versions, and IDs.

### Interaction Philosophy
Actions should feel reversible and accountable. Destructive actions ask for confirmation, workflow actions immediately update badges and activity history, and the interface always names the actor and the affected document.

### Animation
Use short 160–220ms transitions for hover, drawer, and view changes. Prefer opacity and translate transitions; avoid bouncing or continuous motion. Toasts slide in from the bottom-right and charts fade in only on first render.

### Typography System
Use `Inter` for interface text and `Space Grotesk` for large headings when available, with system fallbacks. Page titles are 28–34px, card labels 11px uppercase with letter spacing, body text 13–15px, and table metadata 12px. Numeric KPI values use semibold weight and tight tracking.

### Brand Essence
**DocuFlow is the calm operating layer for teams that need every document to be findable, reviewable, and accountable.** Personality: precise, reassuring, quietly confident.

### Brand Voice
Headlines and labels are direct and operational; CTAs name the next action.

- “Keep every decision attached to the document.”
- “Review queue · 3 items need your attention.”

### Wordmark & Logo
The wordmark pairs the `D` mark with a lowercase “docu” stem and an emphasized “flow” suffix. The mark is a folded page corner represented by two offset rounded bars, suggesting both a document and a handoff.

### Signature Brand Color
**DocuFlow Cobalt** (`#2563eb`) is the ownable signal color: energetic enough for action, restrained enough for a professional records workspace.
