# ApplyTrack

A clean, full-stack **Job Application Tracking System** built with the MERN stack (MongoDB, Express.js, React, Node.js) to help job seekers organize, search, filter, and monitor their job search progress from one centralized dashboard.

---

## Overview & Purpose

When applying to multiple roles across different companies, tracking application dates, job details, and interview stages in scattered spreadsheets quickly becomes error-prone. **ApplyTrack** solves this by providing an authenticated personal workspace where candidates can record every application, track status changes from `Applied` through `Selected` or `Rejected`, filter and search their pipeline, and view real-time summary statistics.

---

## Main Features

- **User Authentication & Session Persistence**: Register, log in, and log out securely using JWTs stored in HTTP-only cookies (`bcryptjs` password hashing, session hydration via `/api/auth/me`).
- **Live Dashboard**: Personalized welcome header, 6 real-time MongoDB-aggregated statistic cards (`Total`, `Applied`, `Shortlisted`, `Interview`, `Selected`, `Rejected`), and a table of the 5 most recent applications.
- **Full Application CRUD**: Add, view, edit, and delete job applications using a reusable modal form (`Company`, `Position`, `Location`, `Job Type`, `Salary`, `Job URL`, `Application Date`, `Status`, `Notes`) with confirmation dialogs before deletion.
- **Backend Search, Filtering & Sorting**: Search by company name or job position, filter by application status, and sort by newest or oldest application date via REST query parameters.
- **Strict User Data Isolation**: Every application query, update, and deletion is scoped to the authenticated user's ID (`req.user._id`).
- **Responsive SaaS Interface**: Clean dashboard shell with a collapsible sidebar on mobile screens, loading states, form validation, and clear error/success feedback.

---

## Technologies Used

### Frontend (`client/`)
- React 19 & Vite
- React Router DOM
- Axios (`withCredentials: true`)
- React Context API (`AuthContext`)
- Lucide React Icons
- CSS3

### Backend (`server/`)
- Node.js & Express.js (v5, ES Modules)
- MongoDB & Mongoose
- JSON Web Token (`jsonwebtoken`)
- `bcryptjs`
- `cookie-parser`, `cors`, `helmet`, `express-rate-limit`, `dotenv`

---

## Screenshots

### Login & Register Pages
![Login and Register Pages](https://github.com/user-attachments/assets/f3f57a6a-b58e-40f7-b4e0-fb96ca728d42)

### Dashboard Overview
![Dashboard Overview](https://github.com/user-attachments/assets/b8ad50a3-baee-4cd2-9bb2-c5ac8b506bd9)

### Applications Management & Modal Form
![Applications Management and Modal Form](https://github.com/user-attachments/assets/369ae1f4-e10d-49a0-8982-2eb3f29c4caa)


---

## Project Folder Structure

```text
ApplyTrack/
├── client/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── applications/
│   │   │   │   ├── ApplicationForm.jsx
│   │   │   │   └── StatusBadge.jsx
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   └── Modal.jsx
│   │   │   └── layout/
│   │   │       ├── MainLayout.jsx
│   │   │       ├── Navbar.jsx
│   │   │       └── Sidebar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Applications.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── formatDate.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── applicationController.js
│   │   ├── authController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── notFoundMiddleware.js
│   ├── models/
│   │   ├── Application.js
│   │   └── User.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   └── dashboardRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── .gitignore
├── CODE0_USAGE.md
└── README.md
```

---

## Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas cluster or local MongoDB instance

### 1. Clone the Repository
```bash
git clone https://github.com/Shravan7x/ApplyTrack.git
cd ApplyTrack
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## Environment Variables

Create `.env` files in both `server/` and `client/` based on their `.env.example` templates. Never commit actual `.env` files.

### Backend (`server/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend (`client/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running the Project

Start the backend and frontend in separate terminals:

### Run Backend (`server/`)
```bash
cd server
npm run dev
```
The API server starts on `http://localhost:5000` (health check: `GET http://localhost:5000/api/health`).

### Run Frontend (`client/`)
```bash
cd client
npm run dev
```
The React app opens on `http://localhost:5173`.

### Useful Frontend Scripts
```bash
cd client
npm run lint    # Run oxlint on src/
npm run build   # Build production bundle into client/dist/
```

---

## Demo Account & Sample Data

To explore the application immediately without creating entries from scratch, seed the database with sample data:

```bash
cd server
npm run seed
```

This creates (or resets) a demo account and **8 sample job applications** spanning all 5 statuses (`Applied`, `Shortlisted`, `Interview`, `Selected`, `Rejected`):

- **Email**: `demo@applytrack.com`
- **Password**: `Demo@1234`

*Running `npm run seed` only refreshes the `demo@applytrack.com` user and leaves any other registered users untouched.*

---

## Application Architecture

ApplyTrack follows a decoupled client–server MVC-inspired architecture:

- **Frontend (`client/`)**: React + Vite SPA using React Router DOM for public/protected routes, `AuthContext` for session state, reusable UI components (`Modal`, `ApplicationForm`, `StatusBadge`), and Axios (`withCredentials: true`) for API calls.
- **Backend (`server/`)**: Modular Express v5 REST API separated into `routes/`, `controllers/`, `middleware/` (`protect`, `notFoundMiddleware`, `errorMiddleware`), `models/` (`User`, `Application`), and `utils/`.
- **Database (MongoDB)**: Two Mongoose collections (`users` and `applications`) linked via `Application.user`, using MongoDB aggregation for live dashboard metrics.

---

## API Endpoint Overview

### Health Check
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Verify API server status |

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user and set JWT cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user and set JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | Private | Get currently authenticated user |

### Applications (`/api/applications`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/applications` | Private | List user's applications (`?search=&status=&sort=newest\|oldest`) |
| `POST` | `/api/applications` | Private | Create a new job application |
| `GET` | `/api/applications/:id` | Private | Get one application owned by the user |
| `PUT` | `/api/applications/:id` | Private | Update an application owned by the user |
| `DELETE` | `/api/applications/:id` | Private | Delete an application owned by the user |

### Dashboard (`/api/dashboard`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/dashboard/stats` | Private | Get total/status counts and 5 most recent applications |

---

## Authentication Flow

1. **Password Hashing**: Passwords are salted and hashed with `bcryptjs` in the `User` Mongoose `pre("save")` hook, and `password` has `select: false` so hashes are never returned in normal queries.
2. **HTTP-Only JWT Cookie**: On registration or login, the server signs a 7-day JWT (`{ userId }`) using `JWT_SECRET` and stores it in an `httpOnly` cookie (`token`). In production (`NODE_ENV=production`), `secure: true` and `sameSite: "none"` are enabled.
3. **CORS & Axios**: Express enables `cors({ origin: process.env.CLIENT_URL, credentials: true })`, and Axios configures `withCredentials: true` so the browser automatically attaches the cookie on API calls.
4. **Route Protection & Data Isolation**: Protected endpoints pass through `protect` (`authMiddleware.js`), which verifies the cookie JWT and attaches `req.user`. Application queries filter by both `_id` and `user: req.user._id`.

---

## Testing & Known Limitations

### Verified Checks
- **Backend API & MongoDB Integration**: Verified `GET /api/health` (`200`), registration validation (`400` / `409`), login/logout HTTP-only cookie lifecycle (`200` / `401`), protected `/api/auth/me` access, full application CRUD, combined `?search=&status=&sort=` queries, multi-user data isolation (`404` on cross-user access), and live `/api/dashboard/stats` aggregation updates.
- **Frontend Lint & Build**: Verified `npm run lint` (`oxlint src`, `0` errors) and `npm run build` (`vite build` production bundle).
- **Manual UI Verification**: Verified login/registration, dashboard stats, search/filter/sort, and add/edit/delete flows in the browser (captured in the screenshots above).

### Known Limitations
- **No Pagination**: `GET /api/applications` currently returns all matching records for the user at once; very large lists would benefit from server-side pagination.
- **No Automated Frontend Test Suite**: Verification relies on `oxlint`, `vite build`, backend API integration tests, and manual browser testing rather than Vitest/Playwright E2E tests.
- **Basic Rate Limiting & Cookie Scope**: API rate limiting (`100` requests / 15 min on `/api`) is in-memory per instance, and cross-origin production deployments require HTTPS for `SameSite=None; Secure` cookies.

---

## AI Development Experience (Frigga Code0)

The **Code0 VS Code Extension** was used selectively to speed up development while independently verifying every piece of code and API behavior:

1. **ESM Startup & CORS Debugging**: Diagnosed ES module `import` hoisting in `server.js` before `dotenv.config()` and verified `GET /api/health` CORS headers.
2. **JWT HTTP-Only Cookie Auth**: Structured `User` password hashing, cookie options helper, and `protect` middleware; tested all auth and error status codes (`201`, `200`, `400`, `401`, `409`).
3. **Scoped CRUD & Dashboard Aggregation**: Designed `{ _id, user: req.user._id }` ownership isolation, search/filter/sort queries, and MongoDB aggregation; verified with multi-user isolation tests.
4. **React Auth Context & Reusable Modal Form**: Built `AuthContext`, `ApplicationForm`, and submission cleanup (`npm run lint`, `npm run build`, untracking `node_modules`).

See [CODE0_USAGE.md](./CODE0_USAGE.md) for full details.

---

## Future Improvements

- Pagination for large application lists.
- Follow-up / interview reminder notifications.
- Export applications to CSV.
- Resume / cover letter attachment tracking.
