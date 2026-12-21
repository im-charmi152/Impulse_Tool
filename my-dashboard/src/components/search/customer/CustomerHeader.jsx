// Customer summary card: name, identifiers, environment, and the two key
// figures that are not shown in any tab. Every value is labelled with its
// table column name only. Every other column appears only in its tab.
import { Building2 } from "lucide-react";
import { formatValue } from "./utils/formatValue";

export default function CustomerHeader({ customer, environment, onCustomerNumberClick }) {
  return (
    <section className="cd-header">
      <div className="cd-identity">
        <div className="cd-avatar">
          <Building2 size={22} />
        </div>
        <div>
          <div className="cd-name-row">
            <h3>{formatValue(customer.NAME)}</h3>
          </div>
          <p className="cd-meta">
            CUST_NBR{" "}
            {onCustomerNumberClick ? (
              <button
                type="button"
                onClick={onCustomerNumberClick}
                className="cd-link"
                title="Open customer details"
              >
                {formatValue(customer.CUST_NBR)}
              </button>
            ) : (
              formatValue(customer.CUST_NBR)
            )}{" "}
            <span>|</span> BR_NBR{" "}
            {formatValue(customer.BR_NBR)} <span>|</span> COMPANY {formatValue(customer.COMPANY)}{" "}
            <span>|</span> {environment}
          </p>
        </div>
      </div>

      <div className="cd-kpis">
        <div className="cd-kpi">
          <span>CUST_TYPE</span>
          <strong>{formatValue(customer.CUST_TYPE)}</strong>
        </div>
        <div className="cd-kpi">
          <span>STATUS_CUST</span>
          <strong>{formatValue(customer.STATUS_CUST)}</strong>
        </div>
         <div className="cd-kpi">
          <span>DATE_LAST_CHANGE</span>
          <strong>{formatValue(customer.DATE_LAST_CHANGE)}</strong>
        </div>
      </div>
    </section>
  );
}
