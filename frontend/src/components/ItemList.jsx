import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function ItemList({ items, onDelete = null, deletingId = null }) {
  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-header">
            <div className="badge-row">
              <StatusBadge label={item.reportType} />
              <StatusBadge label={item.status} />
            </div>
            <span className="category-chip">{item.category}</span>
          </div>

          <h3 className="item-card-title">{item.itemName}</h3>

          <p className="item-card-desc">
            {item.description.length > 110
              ? `${item.description.slice(0, 110)}...`
              : item.description}
          </p>

          <dl className="item-meta">
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Reported By</dt>
              <dd>
                {item.studentName} ({item.rollNumber})
              </dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-primary btn-sm">
              View Details
            </Link>
            {onDelete && (
              <button
                type="button"
                className="btn btn-danger-outline btn-sm"
                onClick={() => onDelete(item._id, item.itemName)}
                disabled={deletingId === item._id}
              >
                {deletingId === item._id ? "Deleting..." : "Delete"}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;