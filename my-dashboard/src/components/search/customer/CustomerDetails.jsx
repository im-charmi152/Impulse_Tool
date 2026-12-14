// Customer Details view: shown after a customer search.
// Composes the header, tab bar, toolbar, and the active tab's content.
import { useMemo, useState } from "react";
import CustomerHeader from "./CustomerHeader";
import CustomerTabBar from "./CustomerTabBar";
import CustomerToolbar from "./CustomerToolbar";
import TabContent from "./tabs/TabContent";
import { getDummyCustomer } from "./data/dummyCustomer";
import { CUSTOMER_FIELD_GROUPS } from "./data/fieldConfig";
import { formatValue } from "./utils/formatValue";
import "./styles/customer-details.css";
import "./styles/customer-tabs.css";
import "./styles/customer-visuals.css";

export default function CustomerDetails({ searchParams }) {
  // Dummy data for now; replace getDummyCustomer() with the API response later.
  const customer = useMemo(() => getDummyCustomer(searchParams), [searchParams]);
  const [activeTab, setActiveTab] = useState("general");
  const [filter, setFilter] = useState("");
  const [copied, setCopied] = useState(false);

  const needle = filter.trim().toLowerCase();
  const visibleGroups = useMemo(
    () =>
      (CUSTOMER_FIELD_GROUPS[activeTab] || [])
        .map((group) => ({
          ...group,
          fields: group.fields.filter(
            (field) =>
              !needle ||
              field.label.toLowerCase().includes(needle) ||
              field.key.toLowerCase().includes(needle),
          ),
        }))
        .filter((group) => group.fields.length > 0),
    [activeTab, needle],
  );

  function handleSelectTab(tabId) {
    setActiveTab(tabId);
    setFilter("");
  }

  function handleExport() {
    const rows = [["Group", "Label", "Key", "Value"]];
    visibleGroups.forEach((group) =>
      group.fields.forEach((field) =>
        rows.push([group.title, field.label, field.key, formatValue(customer[field.key], field.format)]),
      ),
    );
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `customer-${customer.CUST_NBR}-${activeTab}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleCopy() {
    const lines = visibleGroups.flatMap((group) =>
      group.fields.map((field) => `${field.label}: ${formatValue(customer[field.key], field.format)}`),
    );
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="cd-root">
      <CustomerHeader customer={customer} />

      <CustomerTabBar activeTab={activeTab} onSelect={handleSelectTab} onExport={handleExport} />

      <section className="cd-body">
        <CustomerToolbar
          filter={filter}
          onFilterChange={setFilter}
          onCopy={handleCopy}
          copied={copied}
          showTruckLegend={activeTab === "shipping"}
        />

        {visibleGroups.length === 0 ? (
          <p className="cd-empty">No fields match "{filter}".</p>
        ) : (
          <TabContent tab={activeTab} groups={visibleGroups} customer={customer} />
        )}
      </section>
    </div>
  );
}
