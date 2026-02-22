# VolunteerBridge — Volunteer-NGO Community Engagement Platform

A full-stack web application connecting NGOs and volunteers through structured opportunity management and application workflows.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Styling | Custom CSS (dark mode, glassmorphism) |

## Project Structure

```
cep/
├── server/                 # Node.js/Express Backend
│   ├── config/db.js
│   ├── controllers/        # authController, ngoController, volunteerController, opportunityController, applicationController
│   ├── middleware/auth.js
│   ├── models/             # User, NGOProfile, VolunteerProfile, Opportunity, Application
│   ├── routes/             # authRoutes, ngoRoutes, volunteerRoutes, opportunityRoutes, applicationRoutes
│   ├── .env
│   └── server.js
└── client/                 # React + Vite Frontend
    └── src/
        ├── api/axios.js
        ├── context/AuthContext.jsx
        ├── components/     # Navbar, OpportunityCard
        ├── pages/
        │   ├── Landing.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── ngo/        # Dashboard, Profile, NewOpportunity, ManageOpportunities, Applicants
        │   └── volunteer/  # Dashboard, Profile, BrowseOpportunities, MyApplications
        └── App.jsx
```

## Prerequisites

- **Node.js** v18+
- **MongoDB** running locally on port 27017

Start MongoDB (if not running as a service):
```bash
mongod
```

## Setup & Run

### 1. Backend

```bash
cd D:\Work\College\SY Sem-2\CEP\Proj\cep\server
npm install
npm run dev
```

Server starts at **http://localhost:5000**

### 2. Frontend

```bash
cd D:\Work\College\SY Sem-2\CEP\Proj\cep\client
npm install
npm run dev
```

Frontend starts at **http://localhost:5173**

> The Vite dev server proxies `/api/*` requests to the backend automatically.

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register (body: email, password, role, name) |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### NGO
| Method | Route | Description |
|--------|-------|-------------|
| GET/PUT | `/api/ngo/profile` | View/Update NGO profile |
| POST | `/api/opportunities` | Create opportunity |
| GET | `/api/opportunities/my` | Get own opportunities |
| PUT/DELETE | `/api/opportunities/:id` | Update/Delete opportunity |
| GET | `/api/opportunities/:id/applications` | Get applicants |
| PUT | `/api/applications/:id/status` | Accept/Reject application |

### Volunteer
| Method | Route | Description |
|--------|-------|-------------|
| GET/PUT | `/api/volunteer/profile` | View/Update volunteer profile |
| GET | `/api/opportunities` | Browse opportunities (filters: search, location, skill, duration) |
| POST | `/api/applications/:opportunityId` | Apply to opportunity |
| GET | `/api/applications/my` | View own applications |

## Environment Variables

`server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/volunteer_ngo
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

## Features

- **Role-based auth**: NGO and Volunteer accounts with separate dashboards
- **Opportunity management**: Full CRUD for NGO opportunity postings
- **Application workflow**: Apply → Pending → Accepted/Rejected
- **Skill matching**: Opportunities matching volunteer skills get a highlighted "Skills Match" banner
- **Filters**: Browse by location, skill, duration, and keyword search
- **Cover notes**: Volunteers can include a message with their application
- **Duplicate prevention**: Can't apply to the same opportunity twice
- **Responsive UI**: Dark mode glassmorphism design with Inter font

## Database Schema

```
User: { email, password (hashed), role: 'ngo'|'volunteer' }
NGOProfile: { userId, name, description, location, focusAreas[], contactEmail, website, phone }
VolunteerProfile: { userId, name, bio, skills[], interests[], availability, location, phone }
Opportunity: { ngoId, title, description, location, skills[], duration, deadline, status, applicationCount }
Application: { opportunityId, volunteerId, status: 'pending'|'accepted'|'rejected', coverNote }
```