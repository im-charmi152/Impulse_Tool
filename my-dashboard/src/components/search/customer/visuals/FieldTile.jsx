// One field shown as a tile: label, DB column name, and the value styled by type.
import { Calendar } from "lucide-react";
import { formatValue, hasValue } from "../utils/formatValue";

// Shows a value in the style that fits its type.
function ValueBadge({ format, value }) {
  if (!hasValue(value)) return <span className="cv-empty-value">—</span>;
  if (format === "yesno") {
    return (
      <span className={`cv-pill ${value ? "cv-pill-on" : "cv-pill-off"}`}>
        <span className="cv-pill-dot" />
        {value ? "Yes" : "No"}
      </span>
    );
  }
  if (format === "date") {
    return (
      <span className="cv-date">
        <Calendar size={12} />
        {formatValue(value, "date")}
      </span>
    );
  }
  if (format === "money") return <span className="cv-money">{formatValue(value, "money")}</span>;
  if (format === "percent") return <span className="cv-percent">{formatValue(value, "percent")}</span>;
  if (format === "number") return <span className="cv-number">{formatValue(value, "number")}</span>;
  return <span className="cv-text">{String(value)}</span>;
}

export default function FieldTile({ field, value }) {
  return (
    <div className="cv-tile">
      <div className="cv-tile-head">
        <span className="cv-tile-label">{field.label}</span>
        <code className="cv-tile-key">{field.key}</code>
      </div>
      <ValueBadge format={field.format} value={value} />
    </div>
  );
}
