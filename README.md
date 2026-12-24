# Campus Facility Complaint Management System

A web-based application that allows students to submit and manage complaints related to campus facilities.

## Features
- Submit complaints with student details.
- View all submitted complaints.
- Search complaints by roll number.
- Filter complaints by category and status.
- Update complaint status.
- Delete complaints.
- Dashboard showing complaint statistics.

## Technology Stack
- Frontend: React.js, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- API Communication: Fetch API

## Project Structure
```text
fsd3-mt2/
├── frontend/
├── backend/
└── README.md
```

## Installation and Setup

### Backend
```bash
cd backend
npm install
```

Create a `.env` file inside backend:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:
```bash
node server.js
```

### Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

## Student Details
- Name: Aaradhya Singh
- Roll Number: 2500320100006
