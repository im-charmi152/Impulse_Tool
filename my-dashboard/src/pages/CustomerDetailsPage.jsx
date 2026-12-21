// Customer Details page: opened in a new tab from the customer summary card.
// Reads the customer record saved by openCustomerDetailsTab and shows the
// full tabbed view.
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import CustomerFullView from "../components/search/customer/CustomerFullView";
import { loadDetailsRecord } from "../utils/detailsNavigation";

export default function CustomerDetailsPage({ searchParams }) {
  const saved = loadDetailsRecord(searchParams.get("ref"), "customer");

  // Browser tab title for this page.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Customer Maintenance";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <main className="max-w-[1440px] mx-auto p-4 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <div className="mb-2 inline-flex items-center rounded-full border border-[#DBEAFE] bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F6CBD]">
              Selected Customer
            </div>

            <h1 className="text-lg font-bold text-[#0033A0]">Customer Details</h1>

            <p className="text-xs text-[#64748B] mt-0.5">
              Detailed information for the selected customer record
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.close()}
            className="flex items-center gap-1.5 text-xs font-medium text-white bg-[#0033A0] rounded-md px-3 py-2 hover:bg-[#002580]"
          >
            <ArrowLeft size={13} />
            Close Tab
          </button>
        </div>

        {saved?.customer ? (
          <CustomerFullView
            customer={saved.customer}
            environment={saved.environment}
            initialTab={saved.tabId}
          />
        ) : (
          <p className="text-xs text-[#64748B]">
            This customer record is no longer available. Close this tab and search again.
          </p>
        )}
      </main>
    </div>
  );
}
