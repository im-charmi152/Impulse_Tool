// Customer Details summary: shown after a customer search.
// Shows one card of basic fields. Selecting the card opens the full
// customer view in a new tab (see pages/CustomerDetailsPage.jsx).
import { useEffect, useState } from "react";
import {
  ArrowUpDown,
  Briefcase,
  Building2,
  CalendarClock,
  CreditCard,
  Flag,
  GitBranch,
  Globe,
  Hash,
  ShoppingCart,
  UserCircle,
  Users,
} from "lucide-react";
import CustomerHeader from "./CustomerHeader";
import CustomerTabBar from "./CustomerTabBar";
import SectionCard from "./visuals/SectionCard";
import { getCustomerDetails } from "../../../services/customerApi";
import { toCustomerRecord } from "./data/responseKeys";
import { formatValue } from "./utils/formatValue";
import { openCustomerDetailsTab } from "../../../utils/detailsNavigation";
import "./styles/customer-details.css";
import "./styles/customer-tabs.css";
import "./styles/customer-visuals.css";

// The single tab on the search screen. Kept here, not in data/customerTabs.js,
// so it does not appear on the full customer details page.
const SEARCH_TABS = [
  { id: "custmain", label: "Customer Maintenance", icon: "info" },
];

// Basic fields shown on the summary card. Labels are the DB column names.
const SUMMARY_FIELDS = [
  { key: "MSTR_CUST_NBR", icon: Hash },
  { key: "MSTR_BR_NBR", icon: Building2 },
  { key: "PARENT_BR_NBR", icon: GitBranch },
  { key: "PARENT_CUST_NBR", icon: Users },
  { key: "CONFIG_PRICING", icon: Briefcase },
  { key: "HI_CR_AMT", icon: Flag },
  { key: "SORT_CODE", icon: ArrowUpDown },
  { key: "CR_LIMIT", icon: CreditCard },
  { key: "OPEN_ORDERS", icon: ShoppingCart },
  { key: "DB_DATE", icon: CalendarClock },
  { key: "DB_NBR", icon: Globe },
  { key: "DB_RATING", icon: UserCircle },
];

function SummaryTile({ field, value, onOpen }) {
  const Icon = field.icon;
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      className="group flex items-start gap-3 p-3 rounded-xl bg-white border border-[#DBEAFE] hover:border-[#93C5FD] hover:shadow-sm transition-all cursor-pointer"
    >
      <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center flex-shrink-0">
        <Icon size={14} className="text-[#0F6CBD]" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[9px] uppercase tracking-wider text-[#64748B] mb-1">
          {field.key}
        </p>
        <p className="text-xs text-black truncate">{formatValue(value)}</p>
      </div>
    </div>
  );
}

export default function CustomerDetails({ searchParams }) {
  // customer is a record keyed by DB column name (see toCustomerRecord).
  const [customer, setCustomer] = useState(null);
  const [loadState, setLoadState] = useState({
    status: "loading",
    message: "",
  });
  // Clicking the customer number opens the full customer view in a new tab.
  const openFullView = () =>
    openCustomerDetailsTab(customer, searchParams.environment, "general");

  useEffect(() => {
    const controller = new AbortController();
    setCustomer(null);
    setLoadState({ status: "loading", message: "" });

    getCustomerDetails(
      {
        countryCode: searchParams.companyCode,
        customerBranchNbr: searchParams.branch,
        customerNumber: searchParams.customerNumber,
        environment: searchParams.environment,
      },
      controller.signal,
    )
      .then((data) => {
        setCustomer(toCustomerRecord(data));
        setLoadState({ status: "ready", message: "" });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        if (error.response?.status === 404) {
          setLoadState({ status: "notFound", message: "" });
        } else {
          setLoadState({
            status: "error",
            message: error.message || "Request failed",
          });
        }
      });

    return () => controller.abort();
  }, [searchParams]);

  if (loadState.status === "loading") {
    return (
      <div className="cd-root">
        <p className="cd-empty">Loading customer…</p>
      </div>
    );
  }

  if (loadState.status === "notFound") {
    return (
      <div className="cd-root">
        <p className="cd-empty">
          Customer {searchParams.customerNumber} was not found in branch{" "}
          {searchParams.branch}.
        </p>
      </div>
    );
  }

  if (loadState.status === "error") {
    return (
      <div className="cd-root">
        <p className="cd-empty">Could not load customer: {loadState.message}</p>
      </div>
    );
  }

  return (
    <div className="cd-root">
      <CustomerHeader
        customer={customer}
        environment={searchParams.environment}
        onCustomerNumberClick={openFullView}
      />

      <CustomerTabBar
        activeTab="custmain"
        tabs={SEARCH_TABS}
        onSelect={() => {}}
      />

      <SectionCard
        title="Customer Details"
        fields={SUMMARY_FIELDS}
        customer={customer}
        body={
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {SUMMARY_FIELDS.map((field) => (
              <SummaryTile
                key={field.key}
                field={field}
                value={customer[field.key]}
                onOpen={() =>
                  openCustomerDetailsTab(customer, searchParams.environment)
                }
              />
            ))}
          </div>
        }
      />
    </div>
  );
}
