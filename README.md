# Sahayak — Helping Hands (MERN Stack)

**Sahayak** is a single-repository MERN stack web application designed to connect differently-abled individuals (**Users**) with community **Volunteers** for timely, dignified everyday assistance. Beneficiaries can submit and track help requests, explore government support schemes, and manage their profiles, while volunteers can review open requests, manage availability, mark requests completed, earn dynamic Certificates of Appreciation, and record donation pledges.

---

## Tech Stack

* **Frontend**: React 19, Vite 5, React Router v6, Tailwind CSS, DaisyUI, Axios, React Toastify, Swiper
* **Backend**: Node.js, Express 4, Mongoose 8
* **Database**: MongoDB Atlas
* **Authentication & Security**: JWT (`jsonwebtoken`), `bcrypt`, role-based access middleware (`user` / `volunteer`), environment-based CORS

---

## Project Structure (Single-Repository Layout)

Both frontend and backend reside at the repository root and share a unified `package.json`:

```text
Sahayak-Helping-Hands/
├── assets/                          # Images, logos, and hero video
├── components/                      # Shared React components & Volunteer Dashboard
│   ├── Button/                      # Role selection modal CTA
│   ├── Footer/                      # Public site footer
│   ├── Header/                      # Home hero banner
│   ├── Navbar/                      # Public responsive navbar
│   ├── ui/                          # Reusable UI primitives (UIButton, Card, FormFields, Badge, Feedback)
│   ├── VolunteerDashboard/          # Volunteer portal & subpages (Heroslider, HelpRequestPage, CertificatePage, DonationPage, LearnPage, Chatbox)
│   ├── AboutUs.jsx
│   ├── Contact.jsx
│   └── ProtectedRoute.jsx           # Role-based route guard
├── config/
│   └── db.js                        # MongoDB Atlas connection setup
├── context/
│   └── AuthContext.jsx              # JWT session & role state provider
├── controllers/                     # Express request handlers
│   ├── contactController.js
│   ├── donationController.js
│   ├── requestController.js
│   ├── userController.js
│   └── volunteerController.js
├── middleware/
│   └── authMiddleware.js            # JWT verification & role authorization
├── models/                          # Mongoose schemas
│   ├── ContactMessage.js
│   ├── Donation.js
│   ├── HelpRequest.js
│   ├── User.js
│   └── Volunteer.js
├── pages/                           # Public & User Dashboard pages
│   ├── Home/Home.jsx
│   ├── Login/LoginUser.jsx
│   ├── Login/LoginVolunteer.jsx
│   ├── SignUp/SignUpUser.jsx
│   ├── SignUp/SignUpVolunteer.jsx
│   └── UserDashboard/UserDashboard.jsx
├── routes/                          # Express API routers
│   ├── contactRoutes.js
│   ├── donationRoutes.js
│   ├── requestRoutes.js
│   ├── userRoutes.js
│   └── volunteerRoutes.js
├── services/
│   └── api.js                       # Centralized Axios client & interceptors
├── utils/
│   └── authHelpers.js               # Validation, normalization, JWT signing helpers
├── App.jsx                          # Root React Router configuration
├── main.jsx                         # React entry point
├── index.html                       # Vite HTML entry
├── index.css                        # Design tokens & global Tailwind styles
├── server.js                        # Express server entry point
├── tailwind.config.js               # Tailwind & Sahayak DaisyUI theme config
├── vite.config.js                   # Vite configuration
├── vercel.json                      # Vercel SPA rewrite configuration
├── .env.example                     # Environment variable template
├── DEPLOYMENT.md                    # Vercel, Render & MongoDB Atlas guide
└── package.json                     # Root dependencies & scripts
```

---

## Local Setup & Running the App

### 1. Clone the Repository

```bash
git clone git@github.com:Pratiksha-120605/Sahayak-Helping-Hands.git
cd Sahayak-Helping-Hands
```

### 2. Install Dependencies

Install all frontend and backend dependencies from the root directory:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
JWT_SECRET=<replace-with-strong-random-secret>
CLIENT_URL=http://localhost:5173
VITE_API_URL=http://localhost:5000/api
```

> **Note**: Never commit `.env` or real credentials to Git. `.env` is excluded via `.gitignore`.

### 4. Available Scripts

Run all commands from the repository root:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts both backend (`node --watch server.js`) and frontend (`vite`) concurrently |
| `npm run dev:backend` | Starts Express backend in watch mode on `http://localhost:5000` |
| `npm run dev:frontend` | Starts Vite React dev server on `http://localhost:5173` |
| `npm run build` | Builds the production frontend bundle into `dist/` |
| `npm run start:backend` | Starts Express backend in production mode (`node server.js`) |
| `npm run start:frontend` | Previews the built frontend (`vite preview`) |

---

## Core API Endpoints

| Group | Endpoint | Access |
| :--- | :--- | :--- |
| Health & Stats | `GET /api/health`, `GET /api/stats` | Public |
| Users | `POST /api/users/signup`, `POST /api/users/login` | Public |
| Users (Profile) | `GET /api/users/me`, `PUT /api/users/me` | `user` JWT |
| Volunteers | `POST /api/volunteers/signup`, `POST /api/volunteers/login` | Public |
| Volunteers (Profile) | `GET /api/volunteers/me`, `PUT /api/volunteers/me` | `volunteer` JWT |
| Help Requests | `POST /api/requests`, `GET /api/requests/my` | `user` JWT |
| Help Requests | `GET /api/requests`, `PATCH /api/requests/:id/accept`, `PATCH /api/requests/:id/complete` | `volunteer` JWT |
| Donations | `POST /api/donations`, `GET /api/donations/my` | `volunteer` JWT |
| Contact | `POST /api/contact` | Public |

---

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions to deploy the frontend on **Vercel**, the backend on **Render**, and the database on **MongoDB Atlas**.
