// Collapsible card that holds one group of fields.
import { useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  Currency,
  CurrencyIcon,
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
  Currency: Currency,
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
  "Sales Ops Codes (1-10)": Network,
  "Sales Ops Codes (11-20)": Network,
  "Sales Ops Codes (21-25)": Network,
  "Sales Flags & Campaigns": Tag,
  "Agency & Partners": Users,
  "Business Profile": Layers,
  Contact: User,
  Delivery: Truck,
  "Carrier & Transit": Truck,
  "Freight & Handling": Truck,
  "Price Setup": Tag,
  Discounts: Receipt,
  "Price Overrides": AlertTriangle,
  "Co-op & Promotions": Star,
  "SmartVar & Support Calls": Network,
  "Credit Program": Wallet,
  "FFS Program": Wallet,
  "Price Protection": Gauge,
  "Max Days": Receipt,
  "Alliance & ACOP": Network,
  "Asset Tags & Program Types": Tag,
  "Order Limits & Holds": AlertTriangle,
  "Backorder Rules": Layers,
  "Serial & Store Rules": Layers,
  "Ecommerce & Ticket Rules": Network,
  "Order Day Limits": Receipt,
  "Return Limits": Receipt,
  "End User & Stock Quality": Gauge,
  "Print SKU & Pricing": Receipt,
  "Print Logos & Watermarks": Star,
  "Print Options": Layers,
  "Collections & Dunning": AlertTriangle,
  "Risk Classes": AlertTriangle,
  "Invoice Setup": Receipt,
  "Invoice Options": Receipt,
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
