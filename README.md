# RYVOJEX – Online Programming Education Platform

**Tagline:** Learn Programming. Build Your Future.

RYVOJEX is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) online programming education platform for school students, college students, and beginners.

---

## Features

- **Public Website:** Home, About Us, Dynamic Course Catalogue (10 seeded courses with search & filters), Course Details, Student Enrollment Form (with unique Reference ID), Contact Form, Public Certificate Verification, and Legal Pages.
- **Authentication & Security:** JWT in HTTP-only cookies, bcrypt password hashing, role-based access control (`student`, `admin`, `super_admin`), Helmet headers, CORS, rate limiting, and express-validator.
- **Student Dashboard:** Overview, My Courses (with batch & WhatsApp group links for approved students), Class Schedule (Google Meet links), Learning Materials, Announcements, Certificates (PDF download), Profile, and Support.
- **Admin Dashboard:** Real-time database metrics, Student Management, Enrollment Approval/Rejection & Batch Assignment, Course Management, Batch & WhatsApp Management, Class Scheduling, Learning Material Upload, Announcements, Certificate Issuance, Contact Messages, and Platform Settings.
- **SEO:** Per-page `<title>`, meta descriptions, canonical URLs, Open Graph tags, Schema.org JSON-LD, dynamic `/sitemap.xml`, and `/robots.txt`.

---

## Local Setup

### 1. Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)

### 2. Backend Setup
```bash
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```

Default seeded Super Admin (change password after first login):
- Email: `admin@ryvojex.com`
- Password: `RyvojexAdmin@2026`

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

---

## Running Tests

```bash
cd server
npm test
```

---

## Production Deployment Guide

1. **Database (MongoDB Atlas):**
   - Create a cluster on MongoDB Atlas, configure network access, and copy the connection string into `MONGODB_URI`.
   - Enable automated daily backups in Atlas.
2. **Backend (Render / Railway / VPS):**
   - Set `NODE_ENV=production`, `COOKIE_SECURE=true`, `CLIENT_URL=https://your-domain.com`, and a strong random `JWT_SECRET`.
   - Start command: `npm start`.
3. **Frontend (Vercel / Netlify / Cloudflare Pages):**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set `VITE_API_URL=https://api.your-domain.com/api` and `VITE_SITE_URL=https://your-domain.com`.
4. **HTTPS & Domain:**
   - Ensure both frontend and backend use HTTPS so `SameSite=Strict; Secure` HTTP-only cookies work properly.
