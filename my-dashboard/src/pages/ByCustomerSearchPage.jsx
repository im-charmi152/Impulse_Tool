import SearchModulePage from "../components/search/SearchModulePage";

export default function ByCustomerSearchPage() {
  return (
    <SearchModulePage
      title="By Customer"
      heading="By Customer"
      primaryLabel="Customer Number"
      primaryPlaceholder="Enter customer number"
      primaryKey="customerNumber"
      includeDateRange
      recentSearchKey="radius_by_customer_recent_searches"
    />
  );
}
