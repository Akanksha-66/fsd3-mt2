import { useState } from "react";

const REPORT_TYPES = ["Lost", "Found"];
const CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];

const getTodayDate = () => new Date().toISOString().split("T")[0];

const buildInitialState = (initialData) => ({
  itemName: initialData?.itemName || "",
  description: initialData?.description || "",
  reportType: initialData?.reportType || "Lost",
  category: initialData?.category || "Electronics",
  location: initialData?.location || "",
  reportDate: initialData?.reportDate
    ? new Date(initialData.reportDate).toISOString().split("T")[0]
    : getTodayDate(),
  studentName: initialData?.studentName || "",
  rollNumber: initialData?.rollNumber || "",
  contactEmail: initialData?.contactEmail || "",
});

function ItemForm({
  initialData = null,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Submit Report",
  onCancel = null,
}) {
  const [formData, setFormData] = useState(() => buildInitialState(initialData));
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (formError) setFormError("");
  };

  const handleReset = () => {
    setFormData(buildInitialState(initialData));
    setFormError("");
  };

  const validate = () => {
    const requiredFields = [
      ["itemName", "Item Name"],
      ["description", "Description"],
      ["location", "Location"],
      ["reportDate", "Report Date"],
      ["studentName", "Student Name"],
      ["rollNumber", "Roll Number"],
      ["contactEmail", "Contact Email"],
    ];

    for (const [key, label] of requiredFields) {
      if (!String(formData[key]).trim()) {
        return `${label} is required.`;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.contactEmail.trim())) {
      return "Please enter a valid contact email address.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const payload = {
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      reportType: formData.reportType,
      category: formData.category,
      location: formData.location.trim(),
      reportDate: formData.reportDate,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim().toLowerCase(),
    };

    const succeeded = await onSubmit(payload);
    if (succeeded && !initialData) {
      setFormData(buildInitialState(null));
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit} noValidate>
      {formError && <div className="alert alert-error">{formError}</div>}

      <div className="form-section">
        <h3 className="form-section-title">Item Information</h3>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="reportType">Report Type *</label>
            <div className="radio-toggle" role="radiogroup" aria-label="Report Type">
              {REPORT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`toggle-btn ${
                    formData.reportType === type
                      ? `active ${type.toLowerCase()}`
                      : ""
                  }`}
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, reportType: type }))
                  }
                >
                  {type === "Lost" ? "Lost Item" : "Found Item"}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="itemName">Item Name *</label>
            <input
              id="itemName"
              name="itemName"
              type="text"
              placeholder="e.g., Black Leather Wallet, Casio Calculator, Student ID Card"
              value={formData.itemName}
              onChange={handleChange}
              maxLength={120}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Campus Location *</label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g., Central Library 2nd Floor, Block B Room 204"
              value={formData.location}
              onChange={handleChange}
              maxLength={200}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reportDate">Date Lost / Found *</label>
            <input
              id="reportDate"
              name="reportDate"
              type="date"
              value={formData.reportDate}
              onChange={handleChange}
              max={getTodayDate()}
              required
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Describe color, brand, unique marks, stickers, or any identifying details..."
              value={formData.description}
              onChange={handleChange}
              maxLength={1000}
              required
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Student Contact Details</h3>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="studentName">Student Name *</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Enter your full name"
              value={formData.studentName}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g., 22CSE104"
              value={formData.rollNumber}
              onChange={handleChange}
              maxLength={50}
              required
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="contactEmail">Contact Email *</label>
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              placeholder="student@campus.edu"
              value={formData.contactEmail}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      {!initialData && (
        <p className="form-hint">
          Note: Every new report is automatically created with initial status{" "}
          <strong>Open</strong>.
        </p>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>

        {onCancel ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Reset Form
          </button>
        )}
      </div>
    </form>
  );
}

export default ItemForm;