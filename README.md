# Campus Lost and Found Portal

A full-stack web application that allows students to report lost or found items on campus, browse and filter submitted reports, and track item status from open report to claimed or returned.

## Live Demo

- **Frontend (Vercel):** Pending deployment — add your live Vercel URL after deploying
- **Backend API (Render):** Pending deployment — add your live Render API URL after deploying
- **GitHub Repository:** [https://github.com/Akanksha-66/fsd3-mt2](https://github.com/Akanksha-66/fsd3-mt2)

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- React Router DOM
- Fetch API

### Backend
- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- dotenv
- cors

## Features

- View live dashboard statistics for total reports, lost items, found items, open reports, and returned items.
- Report a lost or found item with full item and student contact details.
- Browse all submitted reports stored in MongoDB Atlas.
- Search item reports by item name.
- Filter reports by type (`Lost` / `Found`), category, and status.
- View complete item details along with reporter contact information.
- Update item status to `Open`, `Claimed`, or `Returned`.
- Edit item report details or delete reports when no longer needed.
- Responsive interface with loading states, error handling, and empty states.

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/items` | Create a lost or found item report |
| `GET` | `/api/items` | Get all item reports (supports `search`, `reportType`, `category`, `status` query params) |
| `GET` | `/api/items/:id` | Get complete details of a single item report |
| `PUT` | `/api/items/:id` | Update item report details or status |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics |

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Akanksha-66/fsd3-mt2.git
cd fsd3-mt2
```

2. Install dependencies and start the backend:

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` using the values shown in the Environment Variables section below, then run:

```bash
npm start
```

For development auto-reload with nodemon:

```bash
npm run dev
```

3. Install dependencies and start the frontend (in a new terminal):

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` with your backend API URL, then run:

```bash
npm run dev
```

Vite will display the local development URL (usually `http://localhost:5173`) in the terminal.

## Environment Variables

Do **not** commit real `.env` files or database credentials to GitHub. Use `.env.example` as a reference.

### Backend (`backend/.env`)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Deployment

- **Frontend hosting:** Vercel (Root Directory: `frontend`, Build Command: `npm run build`, Output Directory: `dist`, env var: `VITE_API_BASE_URL`)
- **Backend hosting:** Render (Root Directory: `backend`, Build Command: `npm install`, Start Command: `npm start`, env vars: `PORT`, `MONGO_URI`, `CLIENT_URL`)
- **Database:** MongoDB Atlas (Database: `CampusLostFoundDB`, Collection: `items`)

## Author

Developed by **Akanksha Dixit** as part of the **Full Stack Development (FSD) MT2** practical examination project.