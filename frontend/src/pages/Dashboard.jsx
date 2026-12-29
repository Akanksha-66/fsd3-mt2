import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ItemList from "../components/ItemList";
import { getDashboardStats } from "../services/dashboard.service";
import { getItems } from "../services/item.service";

const EMPTY_STATS = {
  total: 0,
  lost: 0,
  found: 0,
  open: 0,
  claimed: 0,
  returned: 0,
};

function Dashboard() {
  const [stats, setStats] = useState(EMPTY_STATS);
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      try {
        const [statsData, itemsData] = await Promise.all([
          getDashboardStats(),
          getItems(),
        ]);
        if (!active) return;
        setStats({
          total: statsData.total ?? 0,
          lost: statsData.lost ?? 0,
          found: statsData.found ?? 0,
          open: statsData.open ?? 0,
          claimed: statsData.claimed ?? 0,
          returned: statsData.returned ?? 0,
        });
        setRecentItems(Array.isArray(itemsData) ? itemsData.slice(0, 6) : []);
        setError("");
      } catch (err) {
        if (!active) return;
        setError(
          err.message ||
            "Unable to connect to the server. Make sure the backend API is running."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboard();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRefreshKey((k) => k + 1);
  };

  const statCards = [
    {
      label: "Total Reports",
      value: stats.total,
      note: "All submitted reports",
      tone: "stat-total",
    },
    {
      label: "Lost Items",
      value: stats.lost,
      note: "Reported missing",
      tone: "stat-lost",
    },
    {
      label: "Found Items",
      value: stats.found,
      note: "Reported recovered",
      tone: "stat-found",
    },
    {
      label: "Open Reports",
      value: stats.open,
      note: "Awaiting action",
      tone: "stat-open",
    },
    {
      label: "Returned Items",
      value: stats.returned,
      note: "Handed back to owners",
      tone: "stat-returned",
    },
  ];

  return (
    <div className="page">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-eyebrow">Campus Portal</span>
          <h1>Campus Lost and Found Portal</h1>
          <p>
            Report missing belongings, log found items on campus, and track item
            status from open report to safe return.
          </p>
        </div>
        <div className="hero-actions">
          <Link to="/report" className="btn btn-light">
            + Report an Item
          </Link>
          <Link to="/browse" className="btn btn-outline-light">
            Browse All Reports
          </Link>
        </div>
      </section>

      {error && (
        <div className="alert alert-error alert-with-action">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleRetry}
          >
            Retry
          </button>
        </div>
      )}

      <section className="section">
        <div className="section-header">
          <h2>Overview Statistics</h2>
          {stats.claimed > 0 && (
            <span className="info-pill">
              {stats.claimed} currently claimed
            </span>
          )}
        </div>

        {loading ? (
          <div className="state-box">
            <div className="spinner" aria-hidden="true" />
            <p>Loading dashboard statistics...</p>
          </div>
        ) : (
          <div className="stats-grid">
            {statCards.map((card) => (
              <div className={`stat-card ${card.tone}`} key={card.label}>
                <span className="stat-label">{card.label}</span>
                <strong className="stat-value">{card.value}</strong>
                <span className="stat-note">{card.note}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Recent Reports</h2>
          <Link to="/browse" className="text-link">
            View all items →
          </Link>
        </div>

        {loading ? (
          <div className="state-box">
            <div className="spinner" aria-hidden="true" />
            <p>Loading recent item reports...</p>
          </div>
        ) : recentItems.length === 0 ? (
          <div className="empty-state">
            <h3>No item reports yet</h3>
            <p>
              Lost something or found an item around campus? Submit the first
              report to get started.
            </p>
            <Link to="/report" className="btn btn-primary">
              Report an Item
            </Link>
          </div>
        ) : (
          <ItemList items={recentItems} />
        )}
      </section>
    </div>
  );
}

export default Dashboard;