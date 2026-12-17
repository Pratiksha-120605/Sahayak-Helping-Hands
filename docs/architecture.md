# System Architecture — Sahayak (Helping Hands)

## 1. System Overview

**Sahayak (Helping Hands)** is a single-repository MERN stack web application built to coordinate everyday community assistance between differently-abled individuals (**Users**) and community **Volunteers**. The repository houses both the React + Vite frontend and the Node.js + Express backend at the root level under a unified `package.json`.

---

## 2. High-Level Architecture

```mermaid
flowchart TD
    U["User / Volunteer Browser"] --> R["React 19 + Vite Frontend (SPA)"]
    R -->|"AuthContext & ProtectedRoute"| A["Axios API Client (services/api.js)"]
    A -->|"HTTP + Bearer JWT (/api/*)"| E["Express.js Backend (server.js)"]
    E -->|"Public Routes (/signup, /login, /contact, /stats)"| C["Route Controllers"]
    E -->|"Protected Routes"| M["Auth Middleware (verifyToken + authorizeRoles)"]
    M --> C
    C --> MG["Mongoose ODM Models"]
    MG --> DB[("MongoDB Atlas")]
```

---

## 3. Frontend Architecture

* **Entry & Providers (`main.jsx`, `App.jsx`)**:
  * `BrowserRouter` (with React Router v6 future flags `v7_startTransition` and `v7_relativeSplatPath`) manages client-side routing.
  * `AuthProvider` (`context/AuthContext.jsx`) wraps the application to manage `token`, `role`, `account`, and session re-validation on page refresh.
* **Routing & Access Control (`App.jsx`, `components/ProtectedRoute.jsx`)**:
  * Public routes: `/`, `/about`, `/contact`, `/login-user`, `/login-volunteer`, `/signup-user`, `/signup-volunteer`.
  * Protected User route: `/user-dashboard/*` (`allowedRoles={["user"]}`).
  * Protected Volunteer route: `/volunteer-dashboard/*` (`allowedRoles={["volunteer"]}`), with nested sub-routes for `/`, `/help`, `/donate`, `/certificates`, and `/learn`.
* **UI Design System (`index.css`, `tailwind.config.js`, `components/ui/`)**:
  * Built on Tailwind CSS and a custom `sahayak` DaisyUI theme (`#047857` primary, `#0F766E` secondary, `#F8FAF9` background, `#FFFFFF` surface, `#1E293B` text).
  * Shared primitives (`UIButton`, `Card`, `StatCard`, `FormField`, `Input`, `Textarea`, `Select`, `Badge`, `Alert`, `LoadingState`, `EmptyState`) ensure visual consistency across public pages and both dashboards.

---

## 4. Backend Architecture

* **Server Entry (`server.js`)**:
  * Loads `.env` via `dotenv`, enables `cors()`, `express.json()`, and `express.urlencoded({ extended: true })`.
  * Verifies `process.env.JWT_SECRET` and establishes the MongoDB Atlas connection via `config/db.js` before binding `PORT` (`process.env.PORT || 5000`).
  * Mounts five feature routers:
    * `/api/users` → `routes/userRoutes.js`
    * `/api/volunteers` → `routes/volunteerRoutes.js`
    * `/api/requests` → `routes/requestRoutes.js`
    * `/api/donations` → `routes/donationRoutes.js`
    * `/api/contact` → `routes/contactRoutes.js`
  * Exposes `GET /api/stats` for real-time aggregate platform counts and handles unmatched `/api/*` routes (`404` JSON) and malformed JSON / unexpected errors via centralized error middleware.
* **Controllers & Shared Helpers (`controllers/`, `utils/authHelpers.js`)**:
  * Business logic is separated by domain (`userController`, `volunteerController`, `requestController`, `donationController`, `contactController`), with shared email normalization, credential validation, JWT signing, and uniform error responses in `utils/authHelpers.js`.

---

## 5. Database Architecture

MongoDB Atlas stores five Mongoose collections with referential links via `ObjectId`:

```mermaid
erDiagram
    USER ||--o{ HELP_REQUEST : "creates (user)"
    VOLUNTEER ||--o{ HELP_REQUEST : "accepts / completes (volunteer)"
    VOLUNTEER ||--o{ DONATION : "records pledge (volunteer)"

    USER {
        ObjectId _id
        String fullName
        String email "unique, lowercase"
        String password "select: false, bcrypt"
        String location
        String phone
        String disabilityType
        String preferredTime
        Date createdAt
        Date updatedAt
    }

    VOLUNTEER {
        ObjectId _id
        String fullName
        String email "unique, lowercase"
        String password "select: false, bcrypt"
        String location
        String helpType
        String availability
        Date createdAt
        Date updatedAt
    }

    HELP_REQUEST {
        ObjectId _id
        ObjectId user "ref: User"
        ObjectId volunteer "ref: Volunteer, nullable"
        String fullName
        String email
        String phone
        String address
        String disabilityType
        String helpDescription
        String emergencyContact
        String contactMethod "Email | Phone | Either"
        String status "pending | accepted | completed"
        Date acceptedAt
        Date completedAt
    }

    DONATION {
        ObjectId _id
        ObjectId volunteer "ref: Volunteer"
        String name
        String email
        Number amount "min: 1"
        String paymentMethod "upi | credit-card | netbanking"
        String status "recorded"
    }

    CONTACT_MESSAGE {
        ObjectId _id
        String name
        String email
        String location
        String phone
        String query
    }
```

---

## 6. Authentication and Authorization Flow

1. **Registration**: `userController.register` and `volunteerController.register` validate required fields, normalize emails (`trim().toLowerCase()`), reject duplicate emails (`409`), and hash passwords with `bcrypt` (`10` salt rounds). `confirmPassword` is validated in `volunteerController` and never persisted in the schema.
2. **Login & JWT Issuance**: `login` queries `.select("+password")`, compares hashes via `bcrypt.compare`, and signs a JWT (`{ id, role }`) with `expiresIn: "1d"` using `process.env.JWT_SECRET`.
3. **Token Verification (`middleware/authMiddleware.js`)**:
   * `verifyToken` parses the `Authorization: Bearer <token>` header, verifies signature/expiry with `jwt.verify`, checks `id` and `role` claims, and attaches `req.auth = { id, role }`.
   * Missing, malformed, or expired tokens return `401`.
4. **Role-Based Authorization (`authorizeRoles`)**:
   * Separate collections and JWT `role` claims (`"user"` vs `"volunteer"`) prevent cross-role access.
   * For example, a `user` token calling `GET /api/volunteers/me` or `GET /api/requests` receives `403 Forbidden`, and a `volunteer` token calling `POST /api/requests` or `GET /api/users/me` receives `403 Forbidden`.

---

## 7. User Request Lifecycle

1. An authenticated User opens `/user-dashboard` and navigates to **Request Form**.
2. Submitting the form sends `POST /api/requests` with `Authorization: Bearer <token>`.
3. `requestController.createRequest` validates required fields and creates a `HelpRequest` document linked to `req.auth.id` with `status: "pending"`.
4. In the **Status** tab, `GET /api/requests/my` retrieves the user's requests sorted newest-first, populating `volunteer` details once accepted or completed.
5. Users can also view and update their own profile via `GET /api/users/me` and `PUT /api/users/me`.

---

## 8. Volunteer Request Lifecycle

1. An authenticated Volunteer opens `/volunteer-dashboard/help`, triggering `GET /api/requests`, which returns all `pending` requests plus requests already assigned to `req.auth.id`.
2. Volunteers can update their availability via `PUT /api/volunteers/me`.
3. Clicking **Accept Request** sends `PATCH /api/requests/:id/accept`. `requestController.acceptRequest` executes an atomic `findOneAndUpdate({ _id: id, status: "pending" }, ...)` so two volunteers cannot accept the same request concurrently (`409` on conflict).
4. Clicking **Mark Completed** sends `PATCH /api/requests/:id/complete`, verifying `{ _id: id, volunteer: req.auth.id, status: "accepted" }` before transitioning to `"completed"`.
5. `GET /api/volunteers/me` computes live `helpedCount` and `completedCount` from `HelpRequest` records; when `helpedCount > 0`, `/volunteer-dashboard/certificates` unlocks the Certificate of Appreciation.
6. Volunteers can also record donation pledges (`POST /api/donations`) and view their recorded pledge totals (`GET /api/donations/my`).

---

## 9. Frontend-Backend Communication

* **Centralized Axios Client (`services/api.js`)**:
  * Resolves `baseURL` from `import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"` and normalizes trailing slashes so `/api` appears exactly once.
  * **Request Interceptor**: Reads `sahayak_token` from `localStorage` and injects `Authorization: Bearer <token>`.
  * **Response Interceptor**: Normalizes network/timeout errors into `error.userMessage`, and on `401` responses for authenticated non-login/signup calls, clears local session storage and dispatches a `sahayak:unauthorized` event caught by `AuthContext` to log the user out cleanly.
* **Startup Session Hydration (`AuthContext.jsx`)**:
  * On page reload, if `sahayak_token` and `sahayak_role` exist, `AuthContext` verifies the token against `GET /api/users/me` or `GET /api/volunteers/me` before rendering protected dashboards.

---

## 10. Important Design Decisions

1. **Single-Repository Structure**: Frontend and backend share root tooling (`concurrently`, single `npm install`, unified `.env`) to simplify local development and assessment review.
2. **Atomic State Transitions for Requests**: Using MongoDB `findOneAndUpdate` with preconditions (`status: "pending"` for accept; `volunteer + status: "accepted"` for complete) prevents race conditions and unauthorized status changes.
3. **Password Non-Exposure**: `select: false` on schema `password` fields ensures hashes are never returned unless explicitly requested during login credential verification.
4. **Honest Pledge Modeling**: Because no payment gateway is integrated, donations are explicitly modeled and labeled as recorded pledges (`status: "recorded"`) rather than simulated payments.
5. **Custom Sahayak Theme Isolation**: Configuring a dedicated `sahayak` theme in `tailwind.config.js` and avoiding DaisyUI `.footer` class collisions prevents third-party CSS overrides on custom responsive layouts.
