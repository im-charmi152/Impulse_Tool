// Horizontal bars for the aging buckets (AGE_1 .. AGE_6).
import { formatValue } from "../utils/formatValue";

export default function AgingBars({ fields, customer }) {
  const values = fields.map((field) => Number(customer[field.key]) || 0);
  const max = Math.max(1, ...values);

  return (
    <div className="cv-aging">
      {fields.map((field, index) => {
        const value = values[index];
        const pct = Math.round((value / max) * 100);
        return (
          <div className="cv-aging-row" key={field.key}>
            <div className="cv-aging-label">
              <span>{field.label}</span>
              <code>{field.key}</code>
            </div>
            <div className="cv-bar">
              <div className={`cv-bar-fill cv-bar-${Math.min(index, 5)}`} style={{ width: `${pct}%` }} />
            </div>
            <span className="cv-aging-value">{formatValue(value, "money")}</span>
          </div>
        );
      })}
    </div>
  );
}
