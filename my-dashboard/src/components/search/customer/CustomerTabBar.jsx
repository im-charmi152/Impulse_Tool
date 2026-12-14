// Tab bar for the customer sections, with the Export button on the right.
import { Download, Info, Link2, MapPin, Tag, Truck, TrendingUp, Wallet } from "lucide-react";
import { CUSTOMER_TABS } from "./data/customerTabs";
import { CUSTOMER_FIELD_GROUPS } from "./data/fieldConfig";

// Icon for each tab's `icon` key in data/customerTabs.js.
const TAB_ICONS = {
  info: Info,
  wallet: Wallet,
  tag: Tag,
  link: Link2,
  chart: TrendingUp,
  map: MapPin,
  truck: Truck,
};

// Number of columns in a tab, shown as the badge on the tab.
function countFields(tabId) {
  return (CUSTOMER_FIELD_GROUPS[tabId] || []).reduce(
    (sum, group) => sum + group.fields.length,
    0,
  );
}

export default function CustomerTabBar({ activeTab, onSelect, onExport }) {
  return (
    <div className="cdt-bar">
      <div className="cdt-tabs" role="tablist" aria-label="Customer detail categories">
        {CUSTOMER_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.icon];
          const selected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`cdt-tab ${selected ? "cdt-tab-active" : ""}`}
              onClick={() => onSelect(tab.id)}
            >
              <Icon size={14} />
              {tab.label}
              <span className="cdt-count">{countFields(tab.id)}</span>
            </button>
          );
        })}
      </div>
      <button type="button" className="cdt-export" onClick={onExport}>
        <Download size={14} />
        Export
      </button>
    </div>
  );
}
