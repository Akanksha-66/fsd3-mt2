# Campus Lost and Found Portal

A full-stack web application that allows students to report lost or found items on campus, browse and filter submitted reports, and track item status from open report to claimed or returned.

## Live Demo

- **Frontend:** [Campus Lost and Found Portal](https://campus-lost-found-frontend-80yg.onrender.com/)
- **Backend API:** [Render Backend](https://campus-lost-found-backend-ht5l.onrender.com)
- **Backend Health Check:** [API Status](https://campus-lost-found-backend-ht5l.onrender.com/api/health)
- **GitHub Repository:** [fsd3-mt2](https://github.com/Akanksha-66/fsd3-mt2)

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

- View dashboard statistics for total reports, lost items, found items, open reports, and returned items.
- Report a lost or found item with item and student contact details.
- Browse all submitted reports stored in MongoDB Atlas.
- Search item reports by item name.
- Filter reports by type (`Lost` / `Found`), category, and status.
- View complete item details along with reporter contact information.
- Update item status to `Open`, `Claimed`, or `Returned`.
- Edit item report details or delete reports.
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

| Method   | Endpoint         | Description                                  |
| :------- | :--------------- | :------------------------------------------- |
| `POST`   | `/api/items`     | Create a lost or found item report           |
| `GET`    | `/api/items`     | Get all item reports with search and filters |
| `GET`    | `/api/items/:id` | Get details of a single item                 |
| `PUT`    | `/api/items/:id` | Update item details or status                |
| `DELETE` | `/api/items/:id` | Delete an item report                        |
| `GET`    | `/api/dashboard` | Get dashboard statistics                     |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Akanksha-66/fsd3-mt2.git
cd fsd3-mt2
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will generally be available at `http://localhost:5173`.

## Environment Variables

Do **not** commit real `.env` files or database credentials to GitHub. Use `.env.example` as a reference.

| Variable            | Purpose                              |
| :------------------ | :----------------------------------- |
| `PORT`              | Backend server port                  |
| `MONGO_URI`         | MongoDB Atlas connection string      |
| `CLIENT_URL`        | Frontend URL allowed by backend CORS |
| `VITE_API_BASE_URL` | Backend API URL used by frontend     |

## Deployment

The application is deployed using **Render**.

### Frontend — Render Static Site

- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment Variable: `VITE_API_BASE_URL`

### Backend — Render Web Service

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables: `PORT`, `MONGO_URI`, `CLIENT_URL`

### Database — MongoDB Atlas

- Database: `CampusLostFoundDB`
- Collection: `items`

## Author

**Akanksha Dixit**

B.Tech CSE | ABES Engineering College

Developed as part of the **Full Stack Development (FSD) MT2 Practical Examination Project**.
