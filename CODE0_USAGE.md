# Frigga Code0 Usage Documentation — ApplyTrack

This document summarizes 4 development activities during the **ApplyTrack** MERN build where Frigga Code0 was used as a coding assistant, along with what was independently verified.

---

## 1. Codebase Audit & ESM Environment Loading Fix (`server.js` / `app.js`)

- **What I Asked**: Inspect the initial `server/` and `client/` scaffold, identify gaps against the project requirements, and fix startup configuration issues.
- **Insights Provided**: Identified that with `"type": "module"` enabled, `import app from "./app.js"` in `server/server.js` is hoisted and evaluated before `dotenv.config()`, causing `process.env.CLIENT_URL` in `server/app.js` to be `undefined` when configuring CORS. Recommended switching to `import "dotenv/config"` at line 1 and moving 404/error middleware into `app.js`. Also flagged the `express-rate-limit` default-export deprecation warning and missing `JWT_SECRET` placeholder.
- **Independently Implemented & Verified**: Configured MongoDB Atlas credentials and a strong `JWT_SECRET` in `server/.env`, ran the backend server, and verified via `curl` that `GET /api/health` returned `200 OK` with `Access-Control-Allow-Origin: http://localhost:5173` and `Access-Control-Allow-Credentials: true`.
- **Outcome**: Clean server startup with working CORS, rate limiting, and centralized JSON error handling.

---

## 2. JWT Cookie Authentication & Protected Routes (`authController.js` / `authMiddleware.js`)

- **What I Asked**: Help structure registration, login, logout, and `/api/auth/me` using `bcryptjs`, JWT, and HTTP-only cookies without exposing password hashes.
- **Insights Provided**: Suggested a `User` schema `pre("save")` password-hashing hook, `select("+password")` restricted to login lookup, a shared `getCookieOptions()` helper in `utils/generateToken.js` so `res.cookie` and `res.clearCookie` use matching attributes, and `protect` middleware reading `req.cookies.token`.
- **Independently Implemented & Verified**: Tested invalid email (`400`), short password (`400`), duplicate email (`409`), valid registration (`201`), wrong password (`401`), login (`200`), protected `/api/auth/me` with and without cookies, and cookie clearing on logout.
- **Outcome**: Stateless HTTP-only cookie authentication working end-to-end with zero password fields returned in API responses.

---

## 3. Application CRUD, Search/Filter & User Data Isolation (`applicationController.js` / `dashboardController.js`)

- **What I Asked**: Build `/api/applications` search, status filtering, sorting, and MongoDB-backed `/api/dashboard/stats` while ensuring users cannot access each other's records.
- **Insights Provided**: Suggested escaping special regex characters in search queries, scoping every query and mutation by `{ _id: id, user: req.user._id }` (returning `404` for unauthorized IDs), and using MongoDB `$match` + `$group` aggregation for live dashboard status counts.
- **Independently Implemented & Verified**: Ran multi-user isolation tests (`User A` vs `User B`) confirming `404` on cross-user `GET`/`PUT`/`DELETE`, combined `?search=&status=&sort=` queries, and verified live dashboard count updates after add, edit, and delete operations.
- **Outcome**: Reliable REST endpoints with strict per-user isolation and database-computed statistics.

---

## 4. Frontend Auth Context, Reusable Modal Form & Build Cleanup

- **What I Asked**: Connect the React + Vite frontend using Axios (`withCredentials: true`), build protected routing, Dashboard, Applications filtering, and reusable Add/Edit/Delete modals, then prepare the repo for submission.
- **Insights Provided**: Structured `AuthContext.jsx` session hydration on mount, reusable `ApplicationForm.jsx` inside `Modal.jsx` with `submitting` guards, debounced search requests, and caught unused Vite template files plus `server/node_modules/` being tracked in Git.
- **Independently Implemented & Verified**: Installed frontend dependencies (`react-router-dom`, `axios`, `lucide-react`), verified `npm run lint` (`0` errors) and `npm run build` (`dist/` built cleanly), and confirmed via `git ls-files` that no `.env`, `node_modules/`, or `dist/` files are tracked in Git.
- **Outcome**: Clean, buildable MERN codebase ready for repository submission.
