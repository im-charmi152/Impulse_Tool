import { useState } from "react";
import { Building2, FileText, Search, Sparkles } from "lucide-react";
import { countryAllowed, environmentChoices, readSession } from "../../auth/accessSession";
import RadiusWatermark from "../common/RadiusWatermark";
import { COUNTRY_CODES, CountryDropdown, EnvironmentDropdown } from "./DashboardSearch";
import CustomerDetails from "./customer/CustomerDetails";
import RecentSearches from "./RecentSearches";
import {
  clearRecentSearches,
  getRecentSearches,
  saveRecentSearch,
} from "./recentSearchStorage";

function initialEnvironment(session) {
  if (session?.mode === "guest") return "Dev";
  if (session?.mode === "production" || session?.mode === "admin") return "Prod";
  return "";
}

export default function EntitySearchDashboard({ entity }) {
  const session = readSession();
  const environments = environmentChoices(session);
  const entityKey = entity.toLowerCase();
  const isInventory = entityKey === "inventory";
  const title = {
    customer: "Customer",
    vendor: "Vendor",
    inventory: "Inventory",
  }[entityKey] || "Customer";
  const primaryLabel = isInventory ? "Inventory Number" : "Customer Number";
  const secondaryLabel = "Company Code";
  const primaryKey = isInventory ? "inventoryNumber" : "customerNumber";
  const secondaryKey = isInventory ? "companyCode" : "branchCompanyCode";
  const recentSearchKey = isInventory
    ? "impulse_inventory_recent_searches"
    : `impulse_${entity}_recent_searches`;
  const includeBranch = entityKey === "customer";
  const branchKey = "branch";
  const recentIdentityFields = [
    primaryKey,
    ...(includeBranch ? [branchKey] : []),
    secondaryKey,
    "environment",
  ];
  const [primaryValue, setPrimaryValue] = useState("");
  const [branchValue, setBranchValue] = useState("");
  const [secondaryValue, setSecondaryValue] = useState("");
  const [environment, setEnvironment] = useState(() => initialEnvironment(session));
  const lockedCodes = environment === "Prod"
    ? COUNTRY_CODES.filter((code) => !countryAllowed(session, environment, code))
    : [];
  const [recentSearches, setRecentSearches] = useState(() =>
    getRecentSearches(recentSearchKey),
  );
  const [searchAttempted, setSearchAttempted] = useState(false);
  const [submittedSearch, setSubmittedSearch] = useState(null);
  // Branch is required for customer search; the other entities don't use it.
  const canSearch = Boolean(
    primaryValue.trim() &&
      (!includeBranch || branchValue.trim()) &&
      secondaryValue.trim() &&
      environment,
  );

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSearch) return;

    const searchData = {
      [primaryKey]: primaryValue.trim(),
      ...(includeBranch ? { [branchKey]: branchValue.trim() } : {}),
      [secondaryKey]: secondaryValue.trim(),
      environment,
    };

    setRecentSearches(
      saveRecentSearch(searchData, recentSearchKey, recentIdentityFields),
    );
    setSubmittedSearch({
      customerNumber: primaryValue.trim(),
      branch: branchValue.trim(),
      companyCode: secondaryValue.trim(),
      environment,
    });
    setSearchAttempted(true);
  }

  function handleRecentSearch(item) {
    const requestedEnvironment = item.environment || initialEnvironment(session);
    const environmentIsAvailable = environments.some(
      (choice) => choice.id === requestedEnvironment && !choice.disabled,
    );
    const selectedEnvironment = environmentIsAvailable
      ? requestedEnvironment
      : environment;

    setPrimaryValue(item[primaryKey] || "");
    setBranchValue(item[branchKey] || "");
    const recentCode = item[secondaryKey] || "";
    const restoredCode = countryAllowed(session, selectedEnvironment, recentCode)
      ? recentCode
      : "";
    setSecondaryValue(restoredCode);
    setEnvironment(selectedEnvironment);
    setSubmittedSearch({
      customerNumber: item[primaryKey] || "",
      branch: item[branchKey] || "",
      companyCode: restoredCode,
      environment: selectedEnvironment,
    });
    setSearchAttempted(true);
  }

  function handleClearRecentSearches() {
    clearRecentSearches(recentSearchKey);
    setRecentSearches([]);
  }

  return (
    <div className="p-4 md:p-5 max-w-[1400px] mx-auto relative">
      <section className="dashboard-search-area">
        <div className="search-decoration search-decoration-left">
          <span className="search-decoration-line line-1" />
          <span className="search-decoration-dot dot-1" />
          <span className="search-decoration-dot dot-2" />
        </div>
        <div className="search-decoration search-decoration-right">
          <span className="search-decoration-line line-2" />
          <span className="search-decoration-dot dot-3" />
          <span className="search-decoration-dot dot-4" />
        </div>
        <div className="search-glow search-glow-left" />
        <div className="search-glow search-glow-right" />

        <div className="dashboard-search-card">
          <div className="dashboard-search-title">
            <div className="dashboard-search-icon"><Sparkles size={17} /></div>
            <div>
              <h2>{title} Search</h2>
              <p>
                Search by {primaryLabel.toLowerCase()}
                {includeBranch ? ", branch" : ""}, {secondaryLabel.toLowerCase()}, and environment
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className={`dashboard-search-form ${isInventory ? "dashboard-inventory-form" : ""} ${includeBranch ? "dashboard-entity-form" : ""}`}
          >
            <div className="dashboard-search-field">
              <label htmlFor={`${entityKey}-primary`}>{primaryLabel}</label>
              <div className="dashboard-input">
                <FileText size={15} />
                <input
                  id={`${entityKey}-primary`}
                  type="text"
                  value={primaryValue}
                  onChange={(event) => setPrimaryValue(event.target.value)}
                  placeholder={`Enter ${primaryLabel.toLowerCase()}`}
                  autoComplete="off"
                  required
                />
              </div>
            </div>

            {includeBranch && (
              <div className="dashboard-search-field">
                <label htmlFor={`${entityKey}-branch`}>Branch</label>
                <div className="dashboard-input">
                  <Building2 size={15} />
                  <input
                    id={`${entityKey}-branch`}
                    type="text"
                    value={branchValue}
                    onChange={(event) => setBranchValue(event.target.value)}
                    placeholder="Enter branch"
                    autoComplete="off"
                    required
                  />
                </div>
              </div>
            )}

            <div className="dashboard-search-field">
              <label htmlFor={`${entityKey}-secondary`}>{secondaryLabel}</label>
              <CountryDropdown
                id={`${entityKey}-secondary`}
                value={secondaryValue}
                onChange={setSecondaryValue}
                options={COUNTRY_CODES}
                lockedCodes={lockedCodes}
              />
            </div>

            <div className="dashboard-search-field">
              <label htmlFor={`${entityKey}-environment`}>Environment</label>
              <EnvironmentDropdown
                id={`${entityKey}-environment`}
                value={environment}
                options={environments}
                onChange={(nextEnvironment) => {
                  setEnvironment(nextEnvironment);
                  if (!countryAllowed(session, nextEnvironment, secondaryValue)) {
                    setSecondaryValue("");
                  }
                }}
              />
            </div>

            <button
              type="submit"
              disabled={!canSearch}
              className="dashboard-search-button"
              aria-label={`Search ${title}`}
              title={`Search ${title}`}
            >
              <Search size={15} />
            </button>
          </form>

          <RecentSearches
            items={recentSearches}
            onSelect={handleRecentSearch}
            onClear={handleClearRecentSearches}
          />

          {searchAttempted && !includeBranch && (
            <p className="mt-3 text-xs text-[#64748B]" role="status">
              {title} search results are unavailable until the backend endpoint is connected.
            </p>
          )}
        </div>
      </section>

      {searchAttempted && includeBranch && submittedSearch && (
        <CustomerDetails searchParams={submittedSearch} />
      )}

      {!searchAttempted && <RadiusWatermark />}
    </div>
  );
}
