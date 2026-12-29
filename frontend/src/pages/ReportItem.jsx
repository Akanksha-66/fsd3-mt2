import { useState } from "react";
import { Link } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

function ReportItem() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdItem, setCreatedItem] = useState(null);

  const handleCreate = async (formData) => {
    setIsSubmitting(true);
    setError("");
    setCreatedItem(null);

    try {
      const savedItem = await createItem(formData);
      setCreatedItem(savedItem);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return true;
    } catch (err) {
      setError(err.message || "Failed to submit item report.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Report a Lost or Found Item</h1>
          <p>
            Fill out the form below with clear details so other students can
            quickly identify and return the item.
          </p>
        </div>
        <Link to="/browse" className="btn btn-secondary">
          Browse Reports
        </Link>
      </div>

      {createdItem && (
        <div className="alert alert-success alert-with-action">
          <span>
            Report for <strong>{createdItem.itemName}</strong> was submitted
            successfully with status <strong>{createdItem.status}</strong>.
          </span>
          <div className="alert-actions">
            <Link
              to={`/items/${createdItem._id}`}
              className="btn btn-primary btn-sm"
            >
              View Report
            </Link>
            <Link to="/browse" className="btn btn-secondary btn-sm">
              Browse All
            </Link>
          </div>
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <ItemForm
          onSubmit={handleCreate}
          isSubmitting={isSubmitting}
          submitLabel="Submit Item Report"
        />
      </div>
    </div>
  );
}

export default ReportItem;