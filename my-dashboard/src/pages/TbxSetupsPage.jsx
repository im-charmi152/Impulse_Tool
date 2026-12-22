import { useState } from "react";
import {
  CountryDropdown,
  COUNTRY_CODES,
  EnvironmentDropdown,
} from "../components/search/DashboardSearch";
import { environmentChoices, readSession } from "../auth/accessSession";
import { TBX_CATEGORIES } from "../data/tbxTables";

function getLandingState() {
  const query = (window.location.hash.split("?")[1] || "").split("#")[0];
  const params = new URLSearchParams(query);
  const category = params.get("category");

  return {
    category: TBX_CATEGORIES.some((item) => item.id === category)
      ? category
      : TBX_CATEGORIES[0].id,
    companyCode: params.get("companyCode") || "",
    environment: params.get("environment") || "",
  };
}

function saveLandingState({ category, companyCode, environment }) {
  const params = new URLSearchParams();
  params.set("category", category);
  if (companyCode) params.set("companyCode", companyCode);
  if (environment) params.set("environment", environment);
  const hash = `#/app/tbx?${params.toString()}`;
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}${hash}`,
  );
}

export default function TbxSetupsPage() {
  const [landingState, setLandingState] = useState(getLandingState);
  const [validationMessage, setValidationMessage] = useState("");
  const activeCategory =
    TBX_CATEGORIES.find((category) => category.id === landingState.category) ||
    TBX_CATEGORIES[0];

  const updateLandingState = (updates) => {
    const next = { ...landingState, ...updates };
    setLandingState(next);
    saveLandingState(next);
    setValidationMessage("");
  };

  const openTable = (table) => {
    if (!landingState.companyCode || !landingState.environment) {
      setValidationMessage(
        "Select a Company Code and Environment before opening a table.",
      );
      return;
    }

    const params = new URLSearchParams({
      tableName: `VSAM_${table}`,
      companyCode: landingState.companyCode,
      environment: landingState.environment,
      category: activeCategory.id,
    });
    saveLandingState(landingState);
    const detailsUrl = new URL(window.location.href);
    detailsUrl.hash = `#/tbx-table-details?${params.toString()}`;
    window.open(detailsUrl.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-5 relative">
      <h1 className="text-lg font-bold text-[#0033A0] mb-4">TBX Table Search</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[760px]">
        <div className="dashboard-search-field">
          <label htmlFor="tbx-company-code">Company Code</label>
          <CountryDropdown
            id="tbx-company-code"
            value={landingState.companyCode}
            onChange={(companyCode) => updateLandingState({ companyCode })}
            options={COUNTRY_CODES}
          />
        </div>

        <div className="dashboard-search-field">
          <label htmlFor="tbx-environment">Environment</label>
          <EnvironmentDropdown
            id="tbx-environment"
            value={landingState.environment}
            onChange={(environment) => updateLandingState({ environment })}
            options={environmentChoices(readSession())}
          />
        </div>
      </div>

      <section className="mt-5" aria-label="TBX table categories">
        <div className="bg-white border border-[#D6E4F7] rounded-t-xl shadow-sm">
          <div className="flex items-center overflow-x-auto">
            {TBX_CATEGORIES.map((category) => {
              const isActive = landingState.category === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => updateLandingState({ category: category.id })}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex items-center px-5 py-3 text-xs font-medium whitespace-nowrap border-b-2 transition-all ${
                    isActive
                      ? "text-[#0F6CBD] border-[#0F6CBD] bg-[#F8FBFF]"
                      : "text-[#6B7280] border-transparent hover:text-[#0F6CBD] hover:bg-[#F8FAFC]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-4">
          {activeCategory.tables.map((table) => (
            <button
              key={table}
              type="button"
              onClick={() => openTable(table)}
              className="enterprise-card min-h-[64px] w-full px-4 py-3 text-left text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F6CBD]/40 hover:bg-[#F8FBFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6CBD]"
            >
              {table}
            </button>
          ))}
        </div>
      </section>

      {validationMessage && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800"
        >
          {validationMessage}
        </div>
      )}
    </div>
  );
}
