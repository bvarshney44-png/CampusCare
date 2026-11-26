# CampusCare — Lost & Found + Maintenance Complaint Portal

A full-stack web application for university students to post Lost and Found items and file hostel maintenance complaints.

## Project Structure

```
CampusCare/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Item.js
│   │   └── Complaint.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── items.js
│   │   ├── complaints.js
│   │   └── upload.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   ├── .env.local
│   ├── .gitignore
│   ├── package.json
│   └── README.md
└── README.md
```

## How to Run

### 1. Backend Server
```bash
cd backend
npm run dev
```

### 2. Frontend Application
```bash
cd frontend
npm run dev
```
