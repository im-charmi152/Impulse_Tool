import SearchModulePage from "../components/search/SearchModulePage";

export default function PurchaseOrderSearchPage() {
  return (
    <SearchModulePage
      title="Purchase Order"
      primaryLabel="Purchase Order Number"
      primaryPlaceholder="Enter purchase order number"
      primaryKey="purchaseOrderNumber"
      includeBranch
      recentSearchKey="radius_purchase_order_recent_searches"
    />
  );
}
