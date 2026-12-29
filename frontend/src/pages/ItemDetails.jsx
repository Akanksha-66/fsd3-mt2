import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import StatusBadge from "../components/StatusBadge";
import { deleteItem, getItemById, updateItem } from "../services/item.service";

const STATUS_OPTIONS = ["Open", "Claimed", "Returned"];

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatDateTime = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    const loadItem = async () => {
      try {
        const data = await getItemById(id);
        if (!active) return;
        setItem(data);
        setError("");
      } catch (err) {
        if (!active) return;
        setItem(null);
        setError(err.message || "Failed to load item details.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadItem();

    return () => {
      active = false;
    };
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    if (!item || item.status === newStatus) return;

    setUpdatingStatus(newStatus);
    setError("");
    setFeedback("");

    try {
      const updated = await updateItem(item._id, { status: newStatus });
      setItem(updated);
      setFeedback(`Status updated to ${newStatus}.`);
    } catch (err) {
      setError(err.message || "Failed to update item status.");
    } finally {
      setUpdatingStatus("");
    }
  };

  const handleEditSubmit = async (updatedFields) => {
    setSavingEdit(true);
    setError("");
    setFeedback("");

    try {
      const updated = await updateItem(item._id, updatedFields);
      setItem(updated);
      setIsEditing(false);
      setFeedback("Item report details updated successfully.");
      return true;
    } catch (err) {
      setError(err.message || "Failed to update item details.");
      return false;
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${item.itemName}"?`
    );
    if (!confirmed) return;

    setDeleting(true);
    setError("");

    try {
      await deleteItem(item._id);
      navigate("/browse", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to delete item report.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Loading item report details...</p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="page">
        <div className="empty-state">
          <h3>Item report unavailable</h3>
          <p>{error || "This item report could not be found."}</p>
          <Link to="/browse" className="btn btn-primary">
            Back to Browse Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="breadcrumb-row">
        <Link to="/browse" className="text-link">
          ← Back to Browse Items
        </Link>
      </div>

      {feedback && <div className="alert alert-success">{feedback}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="details-layout">
        <section className="card details-main">
          <div className="details-header">
            <div className="badge-row">
              <StatusBadge label={item.reportType} />
              <StatusBadge label={item.status} />
              <span className="category-chip">{item.category}</span>
            </div>
            <h1>{item.itemName}</h1>
            <p className="details-subtitle">
              Reported on {formatDate(item.reportDate)} at {item.location}
            </p>
          </div>

          {isEditing ? (
            <div className="edit-wrapper">
              <h2>Edit Item Details</h2>
              <ItemForm
                initialData={item}
                onSubmit={handleEditSubmit}
                isSubmitting={savingEdit}
                submitLabel="Save Changes"
                onCancel={() => setIsEditing(false)}
              />
            </div>
          ) : (
            <>
              <div className="details-section">
                <h2>Description</h2>
                <p className="details-description">{item.description}</p>
              </div>

              <div className="details-section">
                <h2>Report Information</h2>
                <dl className="details-grid">
                  <div>
                    <dt>Report Type</dt>
                    <dd>{item.reportType}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{item.category}</dd>
                  </div>
                  <div>
                    <dt>Campus Location</dt>
                    <dd>{item.location}</dd>
                  </div>
                  <div>
                    <dt>Date Lost / Found</dt>
                    <dd>{formatDate(item.reportDate)}</dd>
                  </div>
                  <div>
                    <dt>Created At</dt>
                    <dd>{formatDateTime(item.createdAt)}</dd>
                  </div>
                  <div>
                    <dt>Last Updated</dt>
                    <dd>{formatDateTime(item.updatedAt)}</dd>
                  </div>
                </dl>
              </div>

              <div className="details-actions-bar">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  className="btn btn-danger-outline"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? "Deleting..." : "Delete Report"}
                </button>
              </div>
            </>
          )}
        </section>

        <aside className="details-sidebar">
          <section className="card sidebar-card">
            <h2>Update Status</h2>
            <p className="sidebar-text">
              Change the report status when the item is claimed by someone or
              returned to its owner.
            </p>
            <div className="status-button-group">
              {STATUS_OPTIONS.map((statusOption) => {
                const isCurrent = item.status === statusOption;
                const isBusy = updatingStatus === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    className={`status-action-btn ${
                      isCurrent ? "current" : ""
                    } status-${statusOption.toLowerCase()}`}
                    disabled={isCurrent || Boolean(updatingStatus)}
                    onClick={() => handleStatusUpdate(statusOption)}
                  >
                    <span>
                      {isBusy
                        ? `Updating to ${statusOption}...`
                        : statusOption}
                    </span>
                    {isCurrent && <small>Current</small>}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card sidebar-card">
            <h2>Reporter Contact</h2>
            <dl className="contact-list">
              <div>
                <dt>Student Name</dt>
                <dd>{item.studentName}</dd>
              </div>
              <div>
                <dt>Roll Number</dt>
                <dd>{item.rollNumber}</dd>
              </div>
              <div>
                <dt>Contact Email</dt>
                <dd>
                  <a
                    href={`mailto:${item.contactEmail}`}
                    className="text-link"
                  >
                    {item.contactEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default ItemDetails;