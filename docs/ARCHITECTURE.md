# CareFlow source map

A single Node server serves the browser and API. The browser calls /api and listens for events. The server checks sessions and staff access, runs the workflow, then updates SQLite. In Firebase mode it also uses Firebase Authentication and the configured Firestore sync. Local hospital operations still depend on SQLite.

| Change | Where to work |
| --- | --- |
| Login and registration | frontend/src/login.jsx |
| React entry and screen mounting | frontend/src/studio.jsx |
| Home, Doctors, Visits, PatientAccount, wayfinding and 3D ribbon | frontend/src/components/ |
| Microphone, speech, reception, staff sign-in, administration and QR dialogs | frontend/src/portal/ |
| HTML shells, CSS and icons | frontend/pages/, frontend/styles/, frontend/assets/ |
| Generated React bundles | frontend/dist/ · regenerate with npm run build |
| HTTP routes and allowed browser files | backend/server.js and backend/assets.js |
| Mira, local model, GPT, transcription | backend/ai/ |
| Booking, waitlist, queue, notifications and handoffs | backend/appointments/ |
| Staff permissions and patient sessions | backend/access/ |
| QR passes, temporary tunnel and live events | backend/network/ |
| PDF, evaluation and performance metrics | backend/reports/ |
| SQLite tables, indexes and triggers | database/schema/ |
| Hospital persistence and Firebase sync | database/hospital.js and database/cloud.js |
| Firestore rules and starter data | database/firebase/ and database/seed/ |
| SQLite runtime files, snapshots and recovery code | database/data/, database/backups/ and database/recovery.js |
| Upgrade, demo and setup commands | scripts/ |
| Regression tests and fixtures | tests/ |
| Example reverse proxy configuration | deploy/ |

## Editing safely

The React components use ES modules. The older portal functions still share browser state and global event handlers. backend/assets.js joins the portal files in a fixed order and serves them at /app.js. Register new classic scripts there. Keep all server data outside the browser allowlist.

Feature setup calls database/schema.js with a named SQL file. Startup creates missing objects. Changing a CREATE TABLE statement does not migrate an existing table. Add a tested migration before making incompatible schema changes.

Keep .env.local beside package.json. Never put private keys, API secrets, real patient details or backups into the frontend or source control. The Firebase Admin credential should remain outside the project. Keep generated bundles and package-lock.json together when distributing a release.
