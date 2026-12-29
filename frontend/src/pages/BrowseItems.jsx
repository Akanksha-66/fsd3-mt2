import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

const REPORT_TYPES = ["All", "Lost", "Found"];
const CATEGORIES = [
  "All",
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];
const STATUSES = ["All", "Open", "Claimed", "Returned"];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [reportType, setReportType] = useState("All");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let active = true;

    const fetchItems = async () => {
      try {
        const data = await getItems({
          search: searchQuery,
          reportType,
          category,
          status,
        });
        if (!active) return;
        setItems(Array.isArray(data) ? data : []);
        setError("");
      } catch (err) {
        if (!active) return;
        setError(
          err.message ||
            "Could not load item reports. Make sure the backend API is running."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchItems();

    return () => {
      active = false;
    };
  }, [searchQuery, reportType, category, status, refreshKey]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRefreshKey((k) => k + 1);
  };

  const handleDelete = async (id, itemName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${itemName}"?`
    );
    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    setFeedback("");

    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      setFeedback(`Deleted report "${itemName}".`);
    } catch (err) {
      setError(err.message || "Failed to delete item report.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleClearFilters = () => {
    setLoading(true);
    setSearchInput("");
    setSearchQuery("");
    setReportType("All");
    setCategory("All");
    setStatus("All");
  };

  const hasActiveFilters =
    searchInput.trim() !== "" ||
    reportType !== "All" ||
    category !== "All" ||
    status !== "All";

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Browse Item Reports</h1>
          <p>
            Search by item name and filter reports by type, category, or status.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Item
        </Link>
      </div>

      <section className="card filter-panel" aria-label="Search and filter items">
        <div className="filter-grid">
          <div className="form-group filter-search">
            <label htmlFor="search-items">Search by Item Name</label>
            <input
              id="search-items"
              type="search"
              placeholder="Search wallet, keys, headphones, ID card..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="filter-type">Report Type</label>
            <select
              id="filter-type"
              value={reportType}
              onChange={(e) => {
                setLoading(true);
                setReportType(e.target.value);
              }}
            >
              {REPORT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type === "All" ? "All Types" : type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-category">Category</label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => {
                setLoading(true);
                setCategory(e.target.value);
              }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-status">Status</label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => {
                setLoading(true);
                setStatus(e.target.value);
              }}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Statuses" : s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filter-footer">
          <span className="result-count">
            {loading
              ? "Searching reports..."
              : `${items.length} ${items.length === 1 ? "report" : "reports"} found`}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleClearFilters}
            >
              Clear Filters
            </button>
          )}
        </div>
      </section>

      {feedback && <div className="alert alert-success">{feedback}</div>}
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

      {loading ? (
        <div className="state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Fetching item reports...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <h3>No matching reports found</h3>
          <p>
            {hasActiveFilters
              ? "Try adjusting your search term or clearing the active filters."
              : "No lost or found items have been reported yet."}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearFilters}
            >
              Reset Filters
            </button>
          ) : (
            <Link to="/report" className="btn btn-primary">
              Report an Item
            </Link>
          )}
        </div>
      ) : (
        <ItemList
          items={items}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </div>
  );
}

export default BrowseItems;