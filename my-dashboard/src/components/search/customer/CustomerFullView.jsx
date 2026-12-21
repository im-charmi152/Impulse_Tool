// Full customer view: header, tab bar, toolbar, and the active tab's content.
// Shown on the Customer Details page, opened from the summary card.
import { useState } from "react";
import CustomerHeader from "./CustomerHeader";
import CustomerTabBar from "./CustomerTabBar";
import CustomerToolbar from "./CustomerToolbar";
import TabContent from "./tabs/TabContent";
import { CUSTOMER_FIELD_GROUPS } from "./data/fieldConfig";
import { formatValue } from "./utils/formatValue";
import "./styles/customer-details.css";
import "./styles/customer-tabs.css";
import "./styles/customer-visuals.css";

export default function CustomerFullView({ customer, environment, initialTab = "general" }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [copied, setCopied] = useState(false);

  const visibleGroups = CUSTOMER_FIELD_GROUPS[activeTab] || [];

  function handleExport() {
    const rows = [["Group", "Column", "Value"]];
    visibleGroups.forEach((group) =>
      group.fields.forEach((field) =>
        rows.push([group.title, field.key, formatValue(customer[field.key], field.format)]),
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
      group.fields.map((field) => `${field.key}: ${formatValue(customer[field.key], field.format)}`),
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
      <CustomerHeader customer={customer} environment={environment} />

      <CustomerTabBar activeTab={activeTab} onSelect={setActiveTab} />

      <section className="cd-body">
        <CustomerToolbar onCopy={handleCopy} onExport={handleExport} copied={copied} />

        <TabContent tab={activeTab} groups={visibleGroups} customer={customer} />
      </section>
    </div>
  );
}
