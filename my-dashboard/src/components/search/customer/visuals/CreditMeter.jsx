// Credit usage meter: highest credit compared with the credit limit.
import { formatValue } from "../utils/formatValue";

export default function CreditMeter({ customer }) {
  const limit = Number(customer.CR_LIMIT) || 0;
  const highest = Number(customer.HI_CR_AMT) || 0;
  const pct = limit ? Math.min(100, Math.round((highest / limit) * 100)) : 0;

  return (
    <div className="cv-meter-card">
      <div className="cv-meter-head">
        <div>
          <span className="cv-meter-eyebrow">Highest Credit vs Credit Limit</span>
          <strong className="cv-meter-value">{pct}%</strong>
        </div>
        <span className="cv-meter-rating">
          Rating <b>{customer.DB_RATING || "—"}</b>
        </span>
      </div>
      <div className="cv-meter">
        <div className="cv-meter-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="cv-meter-foot">
        <span>High: {formatValue(highest, "money")}</span>
        <span>Limit: {formatValue(limit, "money")}</span>
        <span>Times over limit: {customer.TIMES_OVER_LIMIT ?? "—"}</span>
      </div>
    </div>
  );
}
