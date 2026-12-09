import {
  Search,
  Database,
  Wrench,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

export const NAV_ITEMS = [
  {
    id: "search-order",
    label: "Search Order",
    icon: Search,
    children: [
      { id: "sales-order", label: "Sales Order" },
      { id: "customer-po", label: "Customer PO Number" },
      { id: "purchase-order", label: "Purchase Order" },
      { id: "by-customer", label: "By Customer" },
    ],
  },
  {
    id: "master-data",
    label: "Master Data",
    icon: Database,
    children: [
      { id: "customer", label: "Customer" },
      { id: "vendor", label: "Vendor" },
      { id: "inventory", label: "Inventory" },
    ],
  },
  { icon: Wrench, label: "TBX Setups", id: "tbx" },
  { icon: ChartNoAxesColumnIncreasing, label: "Usage Analytics", id: "analytics" },
];

// Fields exposed on the search screen, per "Front-End Web Portal > Features".
// `supported: true` fields are wired to the live .NET GetOrder endpoint
// today (which only accepts poNumber + countryCode). The rest stay visible
// — matching the doc's intended search surface — but disabled, so the UI
// doesn't silently pretend to support a lookup the backend can't do yet.
// Flip `supported` to true here the day the backend adds that endpoint;
// no other file needs to change.
export const SEARCH_FIELDS = [
  { label: "CUST PO NBR", param: "poNumber", supported: true, maxLength:24 },
  { label: "Country Code", param: "countryCode", supported: true , maxLength:2 },
  { label: "Order Number", param: "orderNumber", supported: true , maxLength:5 },
  // { label: "Partner ID", param: "partnerId", supported: true, maxLength:15 },
  // { label: "Customer Number", param: "accountNumber", supported: true, maxLength: 6},
  // { label: "SKU", param: "sku", supported: true, maxLength: 12 },
  // { label: "Transaction ID", param: "transactionId", supported: true, maxLength: 7},
];

// The three order-entry flows the tool must be able to trace, per
// "Order Flow Coverage" in the dev plan.
export const FLOW_TYPES = [
  {
    id: "edi",
    label: "Flow 1 — EDI Order Flow",
    systems: [
      "SB",
      "SB Message Tracker",
      "C:D",
      "C:E",
      "EDI DB2 DB",
      "Impulse DB",
      "ODS DB",
    ],
  },
  {
    id: "xedi-mq",
    label: "Flow 2 — XEDI + MQ Flow",
    systems: [
      "SB",
      "SB Message Tracker",
      "XEDI",
      "MQ",
      "EDI DB2 DB",
      "Impulse DB",
      "ODS DB",
    ],
  },
  {
    id: "x4c",
    label: "Flow 3 — X4C Flow",
    systems: ["X4C", "TIBCO", "Insideline", "Impulse", "ODS"],
  },
];
