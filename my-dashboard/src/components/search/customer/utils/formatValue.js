// Shared value formatting for the customer views.
// Formats are chosen per column (see data/fieldConfig.js -> inferFormat).

const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function hasValue(value) {
  return value !== null && value !== undefined && value !== "";
}

export function formatValue(value, format) {
  if (!hasValue(value)) return "—";
  if (format === "money") return moneyFormatter.format(Number(value));
  if (format === "percent") return `${value}%`;
  if (format === "yesno") return value ? "Yes" : "No";
  if (format === "number") return Number(value).toLocaleString("en-US");
  if (format === "date") {
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
  }
  return String(value);
}
