import SearchModulePage from "../components/search/SearchModulePage";

export default function SalesOrderSearchPage() {
  return (
    <SearchModulePage
      title="Sales Order"
      primaryLabel="Sales Order Number"
      primaryPlaceholder="Enter sales order number"
      primaryKey="orderNumber"
      includeBranch
      recentSearchKey="radius_sales_order_recent_searches"
    />
  );
}
