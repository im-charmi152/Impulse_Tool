// One cargo bay in the truck. Shows the value and the table column name only.
// All bays are white; the value is shown the same way whatever its type.
import { formatValue } from "../../utils/formatValue";

export default function TruckSlot({ field, value }) {
  return (
    <div className="cv-slot" title={field.key}>
      <div className="cv-slot-top">
        <span className="cv-slot-dot" />
      </div>
      <div className="cv-slot-value">{formatValue(value, field.format)}</div>
      <div className="cv-slot-column">{field.key}</div>
    </div>
  );
}
