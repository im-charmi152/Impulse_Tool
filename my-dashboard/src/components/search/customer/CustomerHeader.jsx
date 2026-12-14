// Customer summary card: name, status, identifiers, and four key figures.
import { BadgeCheck, Building2 } from "lucide-react";
import { formatValue } from "./utils/formatValue";

const ACTIVE_STATUS_CODES = ["A", "ACTIVE"];

export default function CustomerHeader({ customer }) {
  const isActive = ACTIVE_STATUS_CODES.includes(String(customer.STATUS_CUST).trim().toUpperCase());

  return (
    <section className="cd-header">
      <div className="cd-identity">
        <div className="cd-avatar">
          <Building2 size={22} />
        </div>
        <div>
          <div className="cd-name-row">
            <h3>{customer.NAME}</h3>
            <span className={`cd-chip ${isActive ? "cd-chip-good" : "cd-chip-muted"}`}>
              <BadgeCheck size={13} /> {customer.STATUS_CUST}
            </span>
          </div>
          <p className="cd-meta">
            Customer #{customer.CUST_NBR} <span>|</span> Branch {customer.BR_NBR}{" "}
            <span>|</span> Company: {customer.COMPANY} <span>|</span> {customer.ENVIRONMENT}
          </p>
        </div>
      </div>

      <div className="cd-kpis">
        <div className="cd-kpi">
          <span>Customer Type</span>
          <strong>{customer.CUST_TYPE}</strong>
        </div>
        <div className="cd-kpi">
          <span>Credit Rating</span>
          <strong>{customer.DB_RATING}</strong>
        </div>
        <div className="cd-kpi">
          <span>Open Orders</span>
          <strong>{customer.OPEN_ORDERS}</strong>
        </div>
        <div className="cd-kpi">
          <span>YTD Payments</span>
          <strong>{formatValue(customer.YTD_PAY_AMOUNT, "money")}</strong>
        </div>
      </div>
    </section>
  );
}
