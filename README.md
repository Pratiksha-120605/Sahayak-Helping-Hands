# Sahayak — Helping Hands

**A MERN stack community assistance platform connecting differently-abled individuals with community volunteers for organized, transparent everyday support.**

---

## 1. Project Overview

**Sahayak (Helping Hands)** is a full-stack single-repository MERN (MongoDB, Express.js, React.js, Node.js) web application. It enables beneficiaries (**Users**) to submit structured assistance requests and track their progress, while enabling **Volunteers** to discover open requests, coordinate assistance through a clear acceptance-to-completion workflow, track completed contributions, unlock dynamic Certificates of Appreciation, and record donation pledges.

* **Repository**: `https://github.com/Pratiksha-120605/Sahayak-Helping-Hands`
* **Architecture Docs**: [docs/architecture.md](./docs/architecture.md)
* **Testing Report**: [docs/testing-report.md](./docs/testing-report.md)
* **Code0 Usage Report**: [docs/code0-usage-report.md](./docs/code0-usage-report.md)

---

## 2. Real-World Problem Statement

People with disabilities or mobility-related limitations often face practical barriers when seeking timely help for day-to-day activities such as mobility support, reading/exam assistance, or local travel. Common challenges include:

* Difficulty finding a willing helper for everyday tasks when family or personal networks are unavailable.
* Lack of a centralized platform to clearly communicate specific assistance requirements, preferred contact methods, and location details.
* Difficulty connecting people who need support with community volunteers who are available at matching times.
* Limited visibility into whether an assistance request has been seen, accepted, or completed.
* Lack of a structured way for volunteers to track their completed contributions and verify community service.

---

## 3. Proposed Solution

Sahayak addresses these coordination gaps by offering a centralized, role-based web platform tailored to both beneficiaries and volunteers:

1. **Dedicated Beneficiary Interface (`/user-dashboard`)**: Simple tab-based navigation for submitting help requests, tracking live status, managing profile details, and viewing resources.
2. **Structured Help Requests**: Captures contact details, location, disability category, help description, optional emergency contact, and preferred contact method (`Email`, `Phone`, or `Either`).
3. **Volunteer Discovery Queue (`/volunteer-dashboard/help`)**: Lists open (`pending`) requests alongside requests accepted or completed by the signed-in volunteer, plus an inline availability selector.
4. **Acceptance & Completion Workflow**: Atomic status transitions (`pending` → `accepted` → `completed`) prevent duplicate acceptance and notify the beneficiary's status table with the assigned volunteer's name and email.
5. **Volunteer Contribution Tracking**: Computes `helpedCount` and `completedCount` directly from MongoDB `HelpRequest` records and updates live platform impact statistics (`/api/stats`).
6. **Certificates of Appreciation (`/volunteer-dashboard/certificates`)**: Automatically unlocks a printable Certificate of Appreciation once a volunteer assists at least one beneficiary (`helpedCount > 0`).
7. **Donation Pledge Recording (`/volunteer-dashboard/donate`)**: Allows volunteers to record donation pledges (`upi`, `credit-card`, `netbanking`) and view their recorded pledge history and total.
8. **Government Support Schemes & Learning Resources**: Provides curated external links to Indian disability support schemes (in the User Dashboard) and assistive training videos (in the Volunteer Dashboard **Learn** page).
9. **Contact & Inquiry Persistence (`/contact`)**: Stores user/community inquiries in MongoDB via `POST /api/contact`.

> **Important Scope Note**: Sahayak is a community coordination tool. It does **not** replace professional healthcare, emergency services, government services, or trained caregivers.

---

## 4. Project Objectives

* Provide separate, secure, role-based authentication and dashboards for **Users** and **Volunteers**.
* Persist all accounts, help requests, donation pledges, and contact messages in **MongoDB Atlas** using Mongoose schemas.
* Ensure transparent request lifecycle tracking with conflict-safe request acceptance.
* Deliver a responsive, accessible UI across mobile (`320px+`), tablet, laptop, and desktop screens.
* Maintain clean single-repository tooling and documentation suitable for technical assessment and collaborative review.

---

## 5. Key Features

* **Dual-Role JWT Authentication**: Separate signup/login flows for Users (`/api/users/*`) and Volunteers (`/api/volunteers/*`) with `bcrypt` password hashing and `1d` JWT expiry.
* **Protected Routes & RBAC**: Frontend `ProtectedRoute` guards and backend `verifyToken` + `authorizeRoles` middleware isolate user and volunteer endpoints.
* **Help Request Lifecycle**: Create (`POST /api/requests`), view own (`GET /api/requests/my`), list open/assigned (`GET /api/requests`), accept atomically (`PATCH /api/requests/:id/accept`), and complete (`PATCH /api/requests/:id/complete`).
* **Profile Management**: View and update user profile (`GET`/`PUT /api/users/me`) and volunteer availability/profile (`GET`/`PUT /api/volunteers/me`).
* **Dynamic Certificates & Impact Stats**: Live platform counts (`GET /api/stats`) and MongoDB-derived certificate eligibility.
* **Donation Pledge Tracking**: Validation, persistence, and pledge total aggregation (`POST /api/donations`, `GET /api/donations/my`).

---

## 6. User Roles and Workflows

### User (Beneficiary) Workflow
1. Visits Sahayak (`/`) and chooses **Join as a User** (or navigates to `/signup-user` / `/login-user`).
2. Registers an account (`POST /api/users/signup`) or logs in (`POST /api/users/login`).
3. Redirects to `/user-dashboard`, where `AuthContext` validates the stored JWT via `GET /api/users/me`.
4. Submits a help request in the **Request Form** tab (`POST /api/requests`).
5. Request is saved in MongoDB (`HelpRequest`) with `status: "pending"`.
6. Tracks live status (`pending` → `accepted` → `completed`) and assigned volunteer details in the **Status** tab (`GET /api/requests/my`).
7. Views and updates personal profile details in **My Profile** (`PUT /api/users/me`).

### Volunteer Workflow
1. Visits Sahayak (`/`) and chooses **Join as a Volunteer** (or navigates to `/signup-volunteer` / `/login-volunteer`).
2. Registers (`POST /api/volunteers/signup`) or logs in (`POST /api/volunteers/login`).
3. Redirects to `/volunteer-dashboard`, viewing live platform impact metrics (`GET /api/stats`) and community stories (`Heroslider.jsx`).
4. Opens **Help Requests** (`/volunteer-dashboard/help`) to browse open requests (`GET /api/requests`) and optionally updates availability (`PUT /api/volunteers/me`).
5. Clicks **Accept Request** (`PATCH /api/requests/:id/accept`), transitioning status from `pending` to `accepted` and assigning their volunteer ID.
6. After assisting the beneficiary, clicks **Mark Completed** (`PATCH /api/requests/:id/complete`), transitioning status from `accepted` to `completed`.
7. System updates `helpedCount` and `completedCount` dynamically in `GET /api/volunteers/me`, unlocking the Certificate of Appreciation at `/volunteer-dashboard/certificates`.
8. Optionally records a donation pledge at `/volunteer-dashboard/donate` (`POST /api/donations`) and views past pledges (`GET /api/donations/my`).

> **Donation Clarification**: The Donation page records donation **pledges** in MongoDB (`status: "recorded"`). No live payment gateway is integrated and no monetary transaction is processed.

---

## 7. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 5, React Router DOM v6 (`6.30.6`), Tailwind CSS 3, DaisyUI 4, Axios, React Toastify, React Modal, Swiper |
| **Backend** | Node.js, Express 4, CORS, `dotenv`, `concurrently` |
| **Database** | MongoDB Atlas, Mongoose 8 |
| **Security & Auth** | `bcrypt`, `jsonwebtoken` (JWT) |
| **UI Widgets** | Dialogflow Messenger (`df-messenger` in Volunteer Dashboard), `@fortawesome/fontawesome-free` |

---

## 8. Application Architecture

Sahayak uses a **single-repository architecture** where the Vite React client and Express API server share a root `package.json`:

* **Frontend**: Renders a Single Page Application (`main.jsx` → `App.jsx`) backed by `AuthContext` (`context/AuthContext.jsx`) and a centralized Axios instance (`services/api.js`) that injects `Authorization: Bearer <token>` headers and handles `401` session expiration.
* **Backend**: `server.js` validates `JWT_SECRET`, connects to MongoDB Atlas (`config/db.js`), mounts domain routers (`/api/users`, `/api/volunteers`, `/api/requests`, `/api/donations`, `/api/contact`) and `/api/stats`, and routes errors through a centralized JSON error handler.

For a deep dive, see [docs/architecture.md](./docs/architecture.md).

---

## 9. Architecture Diagram

```mermaid
flowchart LR
    B["User / Volunteer Browser"] -->|"SPA Routes"| FE["React + Vite Frontend"]
    FE -->|"services/api.js (Bearer JWT)"| EX["Express Server (server.js)"]
    EX -->|"Public: /signup, /login, /contact, /stats"| CT["Controllers"]
    EX -->|"Protected: /me, /requests, /donations"| MW["verifyToken + authorizeRoles"]
    MW --> CT
    CT -->|"Mongoose ODM"| MDB[("MongoDB Atlas")]
```

---

## 10. Project Directory Structure

```text
Sahayak-Helping-Hands/
├── assets/                             # Images, logos, and hero background video
├── components/
│   ├── Button/Button.jsx               # Role selection buttons & confirmation modal
│   ├── Footer/                         # Public site footer & styles
│   ├── Header/Header.jsx               # Public hero section
│   ├── Navbar/Navbar.jsx               # Public responsive navbar
│   ├── ui/                             # Reusable UI primitives (UIButton, Card, FormFields, Badge, Feedback)
│   ├── VolunteerDashboard/
│   │   ├── VolunteerDashboard.jsx      # Nested Volunteer Dashboard router shell
│   │   └── components/                 # Heroslider, HelpRequestPage, CertificatePage, DonationPage, LearnPage, Chatbox, Navbar, Footer
│   ├── AboutUs.jsx
│   ├── Contact.jsx
│   └── ProtectedRoute.jsx              # Role-based route protection wrapper
├── config/db.js                        # MongoDB Atlas connection logic
├── context/AuthContext.jsx             # Client authentication state & session re-verification
├── controllers/                        # Express business logic per domain
├── docs/                               # Architecture, testing, and Code0 documentation
├── middleware/authMiddleware.js        # JWT verification & RBAC middleware
├── models/                             # Mongoose schemas (User, Volunteer, HelpRequest, Donation, ContactMessage)
├── pages/
│   ├── Home/Home.jsx
│   ├── Login/                          # LoginUser.jsx, LoginVolunteer.jsx
│   ├── SignUp/                         # SignUpUser.jsx, SignUpVolunteer.jsx
│   └── UserDashboard/UserDashboard.jsx # Authenticated User Dashboard
├── routes/                             # Express API routers
├── screenshots/                        # Screenshot checklist for submission
├── services/api.js                     # Centralized Axios client & interceptors
├── utils/authHelpers.js                # Shared validation, email normalization, JWT & error helpers
├── App.jsx                             # Top-level React Router setup
├── main.jsx                            # React root mount
├── index.html                          # Vite HTML entry
├── index.css                           # Design tokens, base styles & reduced-motion rules
├── server.js                           # Express server entry point
├── tailwind.config.js                  # Tailwind & Sahayak DaisyUI theme config
├── vite.config.js                      # Vite build & dev config
├── .env.example                        # Environment variable template
├── .gitignore                          # Excludes node_modules, .env, dist
└── package.json                        # Root scripts & dependencies
```

---

## 11. Database Design

| Model | Collection | Key Fields & Relationships |
| :--- | :--- | :--- |
| [User.js](file:///d:/Sahayak/Helping-Hands-MERN/models/User.js) | `users` | `fullName`, `email` (unique, lowercase), `password` (`select: false`), `location`, `phone`, `disabilityType`, `preferredTime`, `timestamps` |
| [Volunteer.js](file:///d:/Sahayak/Helping-Hands-MERN/models/Volunteer.js) | `volunteers` | `fullName`, `email` (unique, lowercase), `password` (`select: false`), `location`, `helpType`, `availability`, `timestamps` |
| [HelpRequest.js](file:///d:/Sahayak/Helping-Hands-MERN/models/HelpRequest.js) | `helprequests` | `user` (`ObjectId` → `User`), `volunteer` (`ObjectId` → `Volunteer`), `fullName`, `email`, `phone`, `address`, `disabilityType`, `helpDescription`, `emergencyContact`, `contactMethod`, `status` (`pending \| accepted \| completed`), `acceptedAt`, `completedAt`, `timestamps` |
| [Donation.js](file:///d:/Sahayak/Helping-Hands-MERN/models/Donation.js) | `donations` | `volunteer` (`ObjectId` → `Volunteer`), `name`, `email`, `amount` (min `1`), `paymentMethod` (`upi \| credit-card \| netbanking`), `status` (`recorded`), `timestamps` |
| [ContactMessage.js](file:///d:/Sahayak/Helping-Hands-MERN/models/ContactMessage.js) | `contactmessages` | `name`, `email`, `location`, `phone`, `query`, `timestamps` |

---

## 12. API Documentation

Base URL: `/api`

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/users/signup` | Public | Register a new beneficiary account |
| `POST` | `/api/users/login` | Public | Authenticate user and return `{ token, user }` |
| `GET` | `/api/users/me` | `user` JWT | Retrieve authenticated user profile |
| `PUT` | `/api/users/me` | `user` JWT | Update authenticated user profile |
| `POST` | `/api/volunteers/signup` | Public | Register a new volunteer account |
| `POST` | `/api/volunteers/login` | Public | Authenticate volunteer and return `{ token, volunteer }` |
| `GET` | `/api/volunteers/me` | `volunteer` JWT | Retrieve volunteer profile + `helpedCount` & `completedCount` |
| `PUT` | `/api/volunteers/me` | `volunteer` JWT | Update volunteer profile & availability |
| `POST` | `/api/requests` | `user` JWT | Submit a new help request (`pending`) |
| `GET` | `/api/requests/my` | `user` JWT | List requests created by the authenticated user |
| `GET` | `/api/requests` | `volunteer` JWT | List all `pending` requests + requests assigned to this volunteer |
| `PATCH` | `/api/requests/:id/accept` | `volunteer` JWT | Atomically accept a `pending` request (`409` if already accepted) |
| `PATCH` | `/api/requests/:id/complete` | `volunteer` JWT | Mark an `accepted` request as `completed` (assigned volunteer only) |
| `POST` | `/api/donations` | `volunteer` JWT | Record a donation pledge (`amount >= 1`) |
| `GET` | `/api/donations/my` | `volunteer` JWT | List volunteer's recorded pledges and `totalAmount` |
| `POST` | `/api/contact` | Public | Submit a contact inquiry |
| `GET` | `/api/stats` | Public | Retrieve live counts (`usersCount`, `volunteersCount`, `requestsCount`, `completedCount`) |

---

## 13. Authentication and Security

* **Password Hashing**: `bcrypt.hash(password, 10)` on registration; `bcrypt.compare` on login. Passwords require at least 6 characters and `select: false` prevents accidental hash leakage.
* **JWT Tokens**: Signed with `{ id, role }` and `{ expiresIn: "1d" }` using `process.env.JWT_SECRET`.
* **Middleware Isolation**: `verifyToken` rejects missing, malformed, or expired Bearer tokens (`401`), and `authorizeRoles` enforces strict `user` vs. `volunteer` separation (`403`).
* **Input & Error Hygiene**: Emails are trimmed and lowercased; `confirmPassword` is validated on volunteer signup and never stored; server `500` responses return generic messages without stack traces.
* **Secret Management**: `.env` is excluded from Git via `.gitignore` and never committed.

---

## 14. Installation and Setup

Clone the repository and install dependencies from the project root:

```bash
git clone git@github.com:Pratiksha-120605/Sahayak-Helping-Hands.git
```

```bash
cd Sahayak-Helping-Hands
```

```bash
npm install
```

---

## 15. Environment Variables

Create a `.env` file in the project root by copying `.env.example`:

```bash
cp .env.example .env
```

| Variable | Required | Description | Example Placeholder |
| :--- | :---: | :--- | :--- |
| `MONGO_URI` | Yes | MongoDB Atlas connection string (`config/db.js`) | `mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority` |
| `JWT_SECRET` | Yes | Secret key used to sign/verify JWTs (`server.js`, `authMiddleware.js`, `authHelpers.js`) | `replace_with_a_secure_random_secret` |
| `PORT` | No | Express server port (defaults to `5000`) | `5000` |
| `VITE_API_BASE_URL` | No | Frontend Axios base URL including `/api` (defaults to `http://localhost:5000/api`) | `http://localhost:5000/api` |

---

## 16. Running the Application

Run all scripts from the repository root:

```bash
# Start both backend (watch mode) and frontend concurrently
npm run dev
```

```bash
# Start backend only (watch mode) on http://localhost:5000
npm run dev:backend
```

```bash
# Start frontend only on http://localhost:5173
npm run dev:frontend
```

```bash
# Build production frontend bundle (outputs to dist/)
npm run build
```

```bash
# Run production backend or preview production frontend build
npm run start:backend
npm run start:frontend
```

---

## 17. Screenshots and Demonstration

Captured application screenshots will be stored in [`screenshots/`](./screenshots/README.md). Refer to the [Screenshots Checklist](./screenshots/README.md) for the 10 target views covering the public site, User Dashboard, Volunteer Dashboard, Certificate, Donation Pledge, and mobile responsive views.

---

## 18. Testing and Validation

Full verification results are documented in [docs/testing-report.md](./docs/testing-report.md):

* **API & MongoDB Integration**: Verified User/Volunteer auth, duplicate prevention (`409`), JWT expiration/validation (`401`), RBAC (`403`), profile persistence, help request lifecycle, donation pledges/totals, contact persistence, and live stats against MongoDB Atlas.
* **Browser E2E & Responsive Testing**: Verified in headless Chromium across `320×720`, `375×812`, `480×900`, `768×1024`, `1024×768`, and `1440×900` viewports with zero horizontal overflow and zero console errors/warnings.
* **Production Build**: `npm run build` completed cleanly (`217` modules transformed, `0` errors).
* **Untested Items (`NOT TESTED`)**: Interactive chat messages inside Dialogflow's closed shadow DOM, clicking Yes/No inside the Home `react-modal` dialog, and the OS print dialog triggered by `window.print()`.

---

## 19. AI-Assisted Development with Code0

The **Code0** VS Code extension was used as an in-editor development assistant during this project. All architecture decisions, code reviews, security checks, and functional testing were independently verified by the developer. See [docs/code0-usage-report.md](./docs/code0-usage-report.md) for detailed activity notes and reflections.

---

## 20. Known Limitations

* **No Integrated Payment Gateway**: The Donation feature records donation pledges in MongoDB (`status: "recorded"`) rather than processing live financial transactions.
* **Local / Pre-Deployment State**: The application is configured and verified locally (`localhost:5173` / `localhost:5000`) and has not yet been deployed to live production hosting.
* **External Dialogflow Dependency**: The Volunteer Dashboard chatbot widget relies on Google's external Dialogflow messenger service, which can experience client-side rate-limiting (`429`) under rapid automated reloads.
* **Browser Print Dependency**: Certificate printing uses `window.print()`, so output formatting depends on the user's browser/OS print settings.
* **Assistive Technology Testing**: While semantic labels, focus indicators, and `prefers-reduced-motion` rules are implemented, full screen-reader testing (NVDA/JAWS/VoiceOver) has not yet been performed.

---

## 21. Future Enhancements

* Real-time notifications (WebSockets / Server-Sent Events) when a volunteer accepts or completes a request.
* Geospatial/location-based volunteer matching and radius filtering.
* Integrated payment gateway (e.g., Razorpay/Stripe) with verified payment receipts.
* Multilingual UI support for regional accessibility.
* Enhanced screen-reader and keyboard-only accessibility auditing.
* Volunteer identity/NSS credential verification workflow.
* Administrative moderation dashboard with platform analytics and reporting.

---

## 22. Conclusion

Sahayak demonstrates an end-to-end, single-repository MERN stack application built around a practical community coordination problem. With role-based JWT authentication, MongoDB-backed workflows for both beneficiaries and volunteers, unified responsive UI components, and transparent documentation of verified behavior and limitations, the project is organized for technical evaluation and future iteration.
