import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

// Update with your full name and university roll number (required in footer of all pages)
const STUDENT_NAME = "Akanksha Dixit";
const ROLL_NUMBER = "2500320100117";

function NotFound() {
  return (
    <div className="page">
      <div className="empty-state">
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <div className="container">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/report" element={<ReportItem />} />
              <Route path="/browse" element={<BrowseItems />} />
              <Route path="/items/:id" element={<ItemDetails />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </main>
        <footer className="footer">
          <div className="container footer-inner">
            <p className="footer-brand">
              Campus Lost and Found Portal &copy; {new Date().getFullYear()}
            </p>
            <p className="footer-student">
              <span>
                <strong>Name:</strong> {STUDENT_NAME}
              </span>
              <span className="footer-divider" aria-hidden="true">
                |
              </span>
              <span>
                <strong>Roll No:</strong> {ROLL_NUMBER}
              </span>
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;