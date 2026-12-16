import SearchModulePage from "../components/search/SearchModulePage";

export default function SalesOrderSearchPage({ onSearch, loading }) {
  return (
    <SearchModulePage
      title="Sales Order"
      primaryLabel="Sales Order Number"
      primaryPlaceholder="Enter sales order number"
      primaryKey="orderNumber"
      includeBranch
      branchKey="branchNbr"
      recentSearchKey="radius_sales_order_recent_searches"
      onSearch={onSearch}
      loading={loading}
      embedded
    />
  );
}
