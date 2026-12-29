const VARIANT_CLASSES = {
  Lost: "badge-lost",
  Found: "badge-found",
  Open: "badge-open",
  Claimed: "badge-claimed",
  Returned: "badge-returned",
};

function StatusBadge({ label }) {
  const variantClass = VARIANT_CLASSES[label] || "badge-default";

  return (
    <span className={`badge ${variantClass}`}>
      <span className="badge-dot" aria-hidden="true" />
      {label}
    </span>
  );
}

export default StatusBadge;