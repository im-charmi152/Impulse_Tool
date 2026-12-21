// One field shown as a tile: the DB column name and the value styled by type.
import { Calendar } from "lucide-react";
import { EMPTY_DISPLAY, formatValue, hasValue, isFlagOn } from "../utils/formatValue";

// Shows a value in the style that fits its type.
function ValueBadge({ format, value }) {
  if (!hasValue(value)) return <span>{EMPTY_DISPLAY}</span>;
  if (format === "yesno") {
    // The stored code (Y / N) is shown as it is; only the colour depends on it.
    return (
      <span className={`cv-pill ${isFlagOn(value) ? "cv-pill-on" : "cv-pill-off"}`}>
        <span className="cv-pill-dot" />
        {formatValue(value, "yesno")}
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
        <span className="cv-tile-column">{field.key}</span>
      </div>
      <ValueBadge format={field.format} value={value} />
    </div>
  );
}
