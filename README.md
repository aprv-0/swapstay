# SwapStay — Student Dashboard (MERN Stack)

**SwapStay** is a student accommodation discovery and roommate-matching platform built with the **MERN Stack (MongoDB, Express.js, React.js, Node.js)** for **Web Technology Lab (Experiments 9 & 10)**.

This repository implements **Part A (Student Dashboard)** along with the **Express + MongoDB REST API** for listings, likes, uploads, and reports, matching the **SwapStay** design system.

---

## Key Features Implemented

### Student Dashboard (Frontend — React 19 + Vite + Tailwind CSS v4)
- **Dashboard (`/`)**: Browse PGs, Flats, Bungalows, and Roommate/Flatmate requirements.
- **Area & Property Filters**: Search by area/locality (e.g., Andheri West, Powai, Vile Parle), filter by Category (`All Listings`, `PGs`, `Flats`, `Bungalows`, `Roommate Needed`), Sharing Type, Preferred Gender, and Maximum Monthly Rent.
- **Like & Shortlist (`/liked`)**: Like/unlike any listing directly from the card or details modal; saved per student in MongoDB (`likes` array) and displayed in the **Liked PGs** tab with a live count badge.
- **Upload PG / Roommate Requirement (`/upload`)**: Validated form to post a PG/Flat on rent or a Roommate/Flatmate requirement; immediately persists to MongoDB and appears at the top of the Student Dashboard.
- **Manage My Uploads (`/my-uploads` & `/edit/:id`)**: Edit (`PUT`) or delete (`DELETE` with confirmation dialog) listings posted by the student.
- **Report Listing**: Report suspicious, fake, or broker listings with a reason and details; persisted in MongoDB (`reports` array) for Admin review.
- **About Us, Contact Us, Terms & Privacy**: Consistent informational pages (`Contact Us` saves inquiries to MongoDB).
- **Session & Logout**: Supports logging out to the Guest view and switching demo student profiles (`Apurva Karpe`, `Rohan Sharma`, or custom student) for standalone testing.

### Backend & Database (Node.js + Express + MongoDB + Mongoose)
- **Database**: `swapstay` (`listings` and `contactmessages` collections)
- **Full CRUD + Student Actions**:
  - `GET /api/health` — Server and MongoDB connection check
  - `GET /api/listings` — Fetch listings with query filters (`category`, `location`, `sharing`, `gender`, `maxRent`, `likedBy`, `ownerId`, `reportedOnly`)
  - `GET /api/listings/:id` — Fetch single listing details
  - `POST /api/listings` — Upload a new PG/Flat/Roommate listing
  - `PUT /api/listings/:id` — Update an existing listing
  - `DELETE /api/listings/:id` — Delete a listing (by owner or admin)
  - `POST /api/listings/:id/like` — Toggle like for `{ studentId }`
  - `POST /api/listings/:id/report` — Add a report `{ reporterId, reporterName, reason, details }`
  - `POST /api/contact` — Store a Contact Us message

---

## Project Structure

```text
swapstay/
├── client/                      # React + Vite + Tailwind CSS v4 frontend
│   ├── src/
│   │   ├── components/          # Navbar, Footer, CategorySearch, PropertyCard, Modals
│   │   ├── context/             # AuthContext (session & integration contract)
│   │   ├── hooks/               # useDialogModal (accessible native <dialog>)
│   │   ├── pages/               # StudentDashboard, LikedListings, UploadListing, MyUploads, AboutUs, ContactUs, Terms, Privacy
│   │   └── services/            # api.js (fetch client for /api/*)
│   └── vite.config.js           # Proxies /api -> http://localhost:5000
└── server/                      # Node.js + Express + Mongoose backend
    ├── data/seedData.js         # Initial Mumbai student PG/Flat/Roommate listings
    ├── models/                  # Listing.js, ContactMessage.js
    ├── routes/                  # listingRoutes.js, contactRoutes.js
    ├── seed.js                  # Standalone database seed script
    └── server.js                # Express app & MongoDB connection (auto-seeds if empty)
```

---

## Installation & Setup

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)

### 1. Start the Backend Server
```bash
cd server
npm install
# Optional: review .env (PORT=5000, MONGO_URI=mongodb://127.0.0.1:27017/swapstay)
npm run dev
```
The server automatically seeds 8 Mumbai student listings into MongoDB if the `listings` collection is empty. To reset and re-seed manually:
```bash
npm run seed
```

### 2. Start the Frontend Client
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Team Merge & Integration Guide (For Harsh & Suraj)

1. **Connecting Auth (Harsh -> Student Dashboard)**:
   - After student login/signup succeeds, store `{ id, name, email, role: 'student' }` in `localStorage.setItem('swapstay_user', JSON.stringify(user))` or pass the authenticated user object into `AuthContext` (`client/src/context/AuthContext.jsx`).
   - Update `logout()` in `AuthContext.jsx` to redirect to your `/login` or `/` guest route.
2. **Connecting Admin Dashboard (Harsh)**:
   - Fetch reported listings with `GET /api/listings?reportedOnly=true`.
   - Delete a flagged listing with `DELETE /api/listings/:id?requesterRole=admin`.
3. **Connecting Guest Homepage (Suraj)**:
   - When `user === null`, `StudentDashboard` automatically renders the Guest view (without Like/Report/Upload/Liked PGs), matching Suraj's `SwapStay` layout and Tailwind theme.
