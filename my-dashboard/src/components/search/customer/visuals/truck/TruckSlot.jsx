// One cargo bay in the truck. Shows only the value, the field name, and the DB column name.
import { formatValue } from "../../utils/formatValue";

export default function TruckSlot({ field, value }) {
  const state = field.format === "yesno" ? (value ? "loaded" : "empty") : "filled";

  return (
    <div className={`cv-slot cv-slot-${state}`} title={field.key}>
      <div className="cv-slot-top">
        <span className="cv-slot-dot" />
      </div>
      <div className="cv-slot-value">
        {field.format === "yesno" ? (value ? "Yes" : "No") : formatValue(value, field.format)}
      </div>
      <div className="cv-slot-label">{field.label}</div>
      <div className="cv-slot-meta">
        <code>{field.key}</code>
      </div>
    </div>
  );
}
