// Collapsible card that holds one group of fields.
import { useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  Gauge,
  Layers,
  Network,
  Receipt,
  Star,
  Tag,
  Truck,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { hasValue } from "../utils/formatValue";
import FieldTile from "./FieldTile";

// Icon for each group title. Unknown titles fall back to Layers.
const SECTION_ICONS = {
  Identity: User,
  Classification: Tag,
  Hierarchy: Network,
  Preferences: Star,
  "Flags & Alerts": AlertTriangle,
  "Account Managers": Users,
  "Credit Limits": Wallet,
  "Highest Credit": Gauge,
  "Credit Rating (D&B)": Star,
  Aging: Layers,
  Balances: Receipt,
  Payments: Wallet,
  "Risk & Collections": AlertTriangle,
  "Terms & Charges": Receipt,
  "Invoicing & Statements": Receipt,
  "Sales Ops Codes": Network,
  "Sales Flags & Campaigns": Tag,
  "Agency & Partners": Users,
  "Business Profile": Layers,
  Contact: User,
  Shipping: Truck,
  "Freight & Handling": Truck,
};

export default function SectionCard({ title, fields, customer, body }) {
  const [open, setOpen] = useState(true);
  const Icon = SECTION_ICONS[title] || Layers;
  const filled = fields.filter((field) => hasValue(customer[field.key])).length;

  return (
    <section className="cv-card">
      <button
        type="button"
        className="cv-card-head"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        <span className="cv-card-icon">
          <Icon size={15} />
        </span>
        <span className="cv-card-title">{title}</span>
        <span className="cv-count">
          {filled}/{fields.length}
        </span>
        <ChevronDown size={16} className={`cv-chevron ${open ? "cv-chevron-open" : ""}`} />
      </button>

      {open && (
        <div className="cv-card-body">
          {body || (
            <div className="cv-tiles">
              {fields.map((field) => (
                <FieldTile key={field.key} field={field} value={customer[field.key]} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
