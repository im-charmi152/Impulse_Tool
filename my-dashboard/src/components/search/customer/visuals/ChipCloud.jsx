// Chips for codes that have a value (used for Sales Ops Codes).
import { formatValue, hasValue } from "../utils/formatValue";

export default function ChipCloud({ fields, customer }) {
  const filled = fields.filter((field) => hasValue(customer[field.key]));
  if (filled.length === 0) return <p className="cv-none">No codes set.</p>;

  return (
    <div className="cv-chips">
      {filled.map((field) => (
        <span className="cv-chip" key={field.key} title={field.key}>
          <span className="cv-chip-label">{field.label}</span>
          <b>{formatValue(customer[field.key], field.format)}</b>
        </span>
      ))}
    </div>
  );
}
