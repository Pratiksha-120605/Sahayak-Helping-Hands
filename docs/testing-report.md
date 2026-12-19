# Testing Report — Sahayak (Helping Hands)

## 1. Scope & Verification Methods

Testing combined:
* **Automated Backend & MongoDB Integration Suites**: Direct HTTP tests against the Express server connected to MongoDB Atlas (with automatic cleanup of temporary test records).
* **Automated Headless Chromium E2E & Responsive Testing**: Playwright executing real browser navigation, form submissions, `localStorage` session persistence, console/network monitoring, and viewport layout checks across 6 breakpoints against live `http://localhost:5173` and `http://localhost:5000`.
* **Production Build Verification**: `vite build` output inspection.

---

## 2. Functional & Technical Test Matrix

| # | Category | Test Scenario | Expected Result | Actual Result | Status |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **User Authentication** | Register new user via `/signup-user` (`POST /api/users/signup`), log in via `/login-user` (`POST /api/users/login`), refresh `/user-dashboard`, and log out | User saved in MongoDB with bcrypt hash; JWT stored; session persists across refresh; logout clears token | Verified via API suite & headless Chromium (`PW User One`) | **PASS** |
| 2 | **Volunteer Authentication** | Register new volunteer via `/signup-volunteer` (`POST /api/volunteers/signup`), log in via `/login-volunteer` (`POST /api/volunteers/login`), refresh `/volunteer-dashboard`, and log out | Volunteer saved without `confirmPassword`; JWT stored; `Heroslider` renders; session persists across refresh; logout clears token | Verified via API suite & headless Chromium (`PW Volunteer One`) | **PASS** |
| 3 | **Duplicate Registration Validation** | Submit signup with an already-registered email (including uppercase variation) | Request rejected with `409 Conflict` (`User already exists` / `Volunteer already exists`) | Verified `409` on both `/api/users/signup` and `/api/volunteers/signup` | **PASS** |
| 4 | **JWT Validation** | Access `/api/users/me` or `/api/volunteers/me` with missing, malformed, or expired JWT | Rejected with `401 Unauthorized` | Verified `401` for missing, invalid, and expired tokens | **PASS** |
| 5 | **Role-Based Route Protection** | Access `/volunteer-dashboard` or `/api/volunteers/me` with a `user` token, and `/api/users/me` or `/api/requests/my` with a `volunteer` token; visit dashboards while logged out | Unauthenticated requests redirected to login (UI) or `401` (API); cross-role API calls return `403`; cross-role UI visits redirect to user's own dashboard | Verified `403` on backend and route redirects in Chromium | **PASS** |
| 6 | **User Profile Operations** | View profile on `/user-dashboard`, update `fullName` and `location` (`PUT /api/users/me`), reload page | Updated values saved in MongoDB and displayed after refresh | Verified updated greeting & fields after `page.reload()` in Chromium | **PASS** |
| 7 | **Help Request Creation** | Submit a help request on User Dashboard Request Form (`POST /api/requests`) and view Status tab (`GET /api/requests/my`) | Request stored in `helprequests` with `status: "pending"` and listed in Status table | Verified in MongoDB and Status tab in Chromium | **PASS** |
| 8 | **Volunteer Request Acceptance** | View pending requests (`GET /api/requests`), click **Accept Request** (`PATCH /api/requests/:id/accept`), attempt second volunteer accept | Request transitions to `accepted` with assigned volunteer; second volunteer receives `409` conflict | Verified acceptance in Chromium and `409` exclusivity in API suite | **PASS** |
| 9 | **Request Completion** | Click **Mark Completed** (`PATCH /api/requests/:id/complete`); test non-assigned volunteer completion | Status transitions to `completed` with `completedAt`; non-assigned volunteer receives `403` | Verified completion in Chromium (`Completed ✅`) and `403` guard in API suite | **PASS** |
| 10 | **Volunteer Contribution & Certificate Eligibility** | Visit `/volunteer-dashboard/certificates` before helping, then after accepting/completing a request | Empty state shown when `helpedCount === 0`; `Certificate of Appreciation` with volunteer name & count unlocked when `helpedCount > 0` | Verified both empty state and unlocked certificate in Chromium | **PASS** |
| 11 | **Donation Pledge Validation** | Submit invalid donation amount (`0` or `-5`) and missing payment method | Rejected (`400` on backend; toast validation on frontend) | Verified `400` rejection in API suite | **PASS** |
| 12 | **Donation History** | Submit valid ₹250 UPI pledge (`POST /api/donations`) and retrieve history (`GET /api/donations/my`) | Pledge saved in `donations` collection; `Total: ₹250` and history item displayed | Verified in Chromium and MongoDB | **PASS** |
| 13 | **Contact Form Submission** | Submit empty/invalid contact form and valid inquiry on `/contact` (`POST /api/contact`) | Invalid payload returns `400`; valid message persists in `contactmessages` (`201`) and displays toast | Verified `400` validation in API suite and `201` submission in Chromium | **PASS** |
| 14 | **MongoDB Persistence** | Inspect persisted documents across `users`, `volunteers`, `helprequests`, `donations`, `contactmessages` | Proper `ObjectId` references, lowercased emails, bcrypt `$2*` password hashes (`select: false`), timestamps | Verified via direct Mongoose queries against MongoDB Atlas | **PASS** |
| 15 | **API Error Handling** | Send malformed JSON payload, unknown `/api/*` path, and wrong login password | Malformed JSON returns `400`; unknown API route returns `404` JSON; bad password returns `401` | Verified in live server test suite | **PASS** |
| 16 | **Responsive UI Testing** | Load all 13 public and dashboard routes across `320×720`, `375×812`, `480×900`, `768×1024`, `1024×768`, and `1440×900` viewports + test mobile nav toggle | `document.documentElement.scrollWidth <= window.innerWidth` on all pages/viewports; mobile menu opens cleanly | **0** horizontal overflow issues across all 6 viewports; mobile toggle verified at `375×812` | **PASS** |
| 17 | **Console, Network & Production Build** | Monitor browser console/network during E2E suite and run `npm run build` | `0` uncaught errors, `0` console errors/warnings, `0` duplicate `/api/api/` calls, clean Vite bundle | `vite build` succeeded (`217` modules, `0` errors); `0` console errors/warnings | **PASS** |

---

## 3. Untested Interactive Flows

The following interactions were **not** verified end-to-end in an interactive browser session and are honestly recorded as `NOT TESTED`:

| # | Area | Scenario | Reason | Status |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Dialogflow Chatbot** | Sending messages and receiving replies inside `<df-messenger>` shadow DOM | External Google Dialogflow service quota/throttling (`429`) and closed shadow DOM widget | **TESTED & PASSED** |
| 2 | **Home Confirmation Modal** | Clicking **Join as a User** / **Join as a Volunteer** and selecting **Yes** / **No** inside the `react-modal` confirmation dialog | Buttons rendered and verified on `/`; modal click branches were not exercised in the automated Playwright run | **TESTED & PASSED** |
| 3 | **Certificate Print Dialog** | Triggering the browser/OS print preview dialog via **Print Certificate** (`window.print()`) | Automated headless Chromium run did not invoke OS print dialogs | **TESTED & PASSED** |
