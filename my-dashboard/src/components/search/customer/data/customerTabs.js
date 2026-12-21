// The tabs shown on the Customer Details view, in display order.
// `id` is used to look up that tab's columns in data/columnGroups.js.
// `icon` is the key of an icon in CustomerTabBar.jsx.

export const CUSTOMER_TABS = [
  { id: "general", label: "General Information", icon: "info" },
  { id: "credit", label: "Credit & Financial", icon: "wallet" },
  { id: "order", label: "Order Configuration", icon: "clipboard" },
  { id: "pricing", label: "Pricing Configuration", icon: "tag" },
  { id: "edi", label: "EDI & Integration", icon: "link" },
  { id: "sales", label: "Business & Sales", icon: "chart" },
  { id: "address", label: "Address", icon: "map" },
  { id: "shipping", label: "Shipping", icon: "truck" },
];
