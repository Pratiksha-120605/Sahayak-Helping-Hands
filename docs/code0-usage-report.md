# Code0 AI-Assisted Development Report

> **Transparency Note:** The **Code0** VS Code extension was installed and used during development of Sahayak. Because Code0 chat transcripts and exact prompt histories are stored locally in the IDE rather than committed to this repository, exact verbatim prompts and Code0 output excerpts are marked **`[Requires Developer Confirmation]`** below so no conversations, prompts, or outputs are fabricated.

---

## Role of Code0 in Development

Code0 was used as an in-editor AI development assistant during the preparation and refinement of this MERN stack project. All architectural decisions, final code edits, security checks, manual/automated testing, and verification of behavior against MongoDB Atlas remained the responsibility of the developer.

---

## Documented Code0-Assisted Activities

### Activity 1: Understanding the Single-Repository MERN Architecture
* **Development Problem / Requirement**: Map how the root-level Vite + React frontend communicates with the Express backend and MongoDB Atlas inside a single repository.
* **Actual Task / Prompt Given to Code0**: `[Requires Developer Confirmation — exact prompt used in Code0 VS Code session]`
* **How Code0 Assisted**: `[Requires Developer Confirmation — confirm specific explanation or codebase summary provided by Code0]`
* **Files / Components Involved**: `package.json`, `server.js`, `config/db.js`, `App.jsx`, `main.jsx`, `vite.config.js`, `services/api.js`
* **Independent Review & Verification**:
  * Verified root npm scripts (`dev`, `dev:backend`, `dev:frontend`, `build`, `start:backend`, `start:frontend`).
  * Verified `services/api.js` base URL normalization and Vite build output (`dist/`).
* **Final Outcome**: Clear single-repository structure documented in `README.md` and `docs/architecture.md` with working root-level startup and build commands.

---

### Activity 2: Backend API & Mongoose Schema Review
* **Development Problem / Requirement**: Ensure `User`, `Volunteer`, `HelpRequest`, `Donation`, and `ContactMessage` models, controllers, and routes handle validation, error responses, and MongoDB persistence reliably.
* **Actual Task / Prompt Given to Code0**: `[Requires Developer Confirmation — exact prompt used in Code0 VS Code session]`
* **How Code0 Assisted**: `[Requires Developer Confirmation — confirm specific schema, validation, or controller suggestions provided by Code0]`
* **Files / Components Involved**: `models/*.js`, `controllers/*.js`, `routes/*.js`, `utils/authHelpers.js`
* **Independent Review & Verification**:
  * Confirmed `confirmPassword` is excluded from `Volunteer.js`, `select: false` is set on `password` fields, and `acceptRequest` / `completeRequest` use atomic `findOneAndUpdate` preconditions.
  * Tested endpoints directly against MongoDB Atlas (`201`, `200`, `400`, `403`, `409` responses).
* **Final Outcome**: All backend endpoints and Mongoose relationships verified against live MongoDB Atlas collections.

---

### Activity 3: Authentication & Role-Based Authorization Verification
* **Development Problem / Requirement**: Ensure JWT signing, token verification, session persistence across page refreshes, and strict separation between `user` and `volunteer` permissions.
* **Actual Task / Prompt Given to Code0**: `[Requires Developer Confirmation — exact prompt used in Code0 VS Code session]`
* **How Code0 Assisted**: `[Requires Developer Confirmation — confirm specific JWT or ProtectedRoute guidance provided by Code0]`
* **Files / Components Involved**: `middleware/authMiddleware.js`, `context/AuthContext.jsx`, `components/ProtectedRoute.jsx`, `pages/Login/LoginUser.jsx`, `pages/Login/LoginVolunteer.jsx`
* **Independent Review & Verification**:
  * Inspected JWT `{ id, role }` payload signing (`expiresIn: "1d"`) and `verifyToken` / `authorizeRoles` middleware behavior.
  * Tested missing, malformed, and expired tokens (`401`), cross-role rejections (`403`), and session persistence across page reloads in Chromium.
* **Final Outcome**: Role-based authentication and route protection confirmed end-to-end across frontend and backend.

---

### Activity 4: Debugging, UI Refinement & Testing Support
* **Development Problem / Requirement**: Resolve integration and rendering issues (such as duplicate `/api` request paths, classic-JSX `React is not defined` errors, and mobile CSS overflow) and verify workflows across viewports.
* **Actual Task / Prompt Given to Code0**: `[Requires Developer Confirmation — exact prompt used in Code0 VS Code session]`
* **How Code0 Assisted**: `[Requires Developer Confirmation — confirm specific debugging or refactoring assistance provided by Code0]`
* **Files / Components Involved**: `services/api.js`, `components/VolunteerDashboard/components/Heroslider.jsx`, `components/Footer/Footer.css`, `pages/UserDashboard/UserDashboard.jsx`, `components/VolunteerDashboard/components/*`
* **Independent Review & Verification**:
  * Ran `npm run build` (`217` modules transformed, `0` errors).
  * Executed automated backend integration tests and headless Chromium E2E tests across `320px`–`1440px` viewports, confirming zero console errors and zero horizontal overflow.
* **Final Outcome**: Confirmed runtime errors, API path mismatches, and responsive overflows were resolved and re-tested.

---

## Reflection

* **Where Code0 Was Useful**: Assisting inside VS Code with exploring unfamiliar files, reviewing MERN integration patterns, and accelerating iterative checks during development.
* **How It Helped Understanding**: Provided quick context across connected React components, Express routes, and Mongoose schemas in a unified codebase.
* **Why Independent Verification Was Essential**: AI suggestions can miss runtime edge cases (such as classic vs. automatic JSX configuration in `vite.config.js`, DaisyUI CSS specificity conflicts in `Footer.css`, or `.env` base URL conventions). Running live API tests, `vite build`, and real browser checks caught and verified the exact runtime behavior.
* **Key Takeaway**: AI coding assistants work best when paired with strict code review, schema/security checks, and reproducible end-to-end testing against the real database.
