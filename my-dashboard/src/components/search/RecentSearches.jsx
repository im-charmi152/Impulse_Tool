import { Clock3, Search } from "lucide-react";

function recentSearchParts(item) {
  return [
    item.poNumber,
    item.orderNumber,
    item.purchaseOrderNumber,
    item.inventoryNumber,
    item.countryCode,
    item.companyCode,
    item.customerNumber,
    item.branch,
    item.branchCompanyCode,
    item.environment,
  ].filter((value) => String(value || "").trim());
}

export default function RecentSearches({ items, onSelect, onClear }) {
  return (
    <div className="dashboard-recent">
      <div className="dashboard-recent-header">
        <div className="dashboard-recent-label">
          <Clock3 size={14} />
          <span>Recent Searches</span>
        </div>
        <button
          type="button"
          className="dashboard-recent-clear"
          onClick={onClear}
          disabled={items.length === 0}
        >
          Clear Search
        </button>
      </div>

      <div className="dashboard-recent-list">
        {items.slice(0, 5).map((item, index) => {
          const parts = recentSearchParts(item);
          const label = parts.join(" · ");
          return (
            <button
              key={`${item.timestamp || "recent"}-${label}-${index}`}
              type="button"
              className="dashboard-recent-chip"
              onClick={() => onSelect(item)}
              aria-label={`Repeat search: ${label}`}
            >
              <Search size={11} />
              {parts.map((part, partIndex) => (
                <span
                  key={`${part}-${partIndex}`}
                  className={partIndex > 0 ? "dashboard-recent-country" : undefined}
                >
                  {part}
                </span>
              ))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
