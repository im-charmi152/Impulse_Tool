import { useState } from "react";
import { Building2, CalendarDays, FileText, Search, Sparkles } from "lucide-react";
import { countryAllowed, environmentChoices, readSession } from "../../auth/accessSession";
import RadiusWatermark from "../common/RadiusWatermark";
import { COUNTRY_CODES, CountryDropdown, EnvironmentDropdown } from "./DashboardSearch";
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

export default function SearchModulePage({
  title,
  heading,
  primaryLabel,
  primaryPlaceholder,
  primaryKey,
  secondaryLabel = "Company Code",
  secondaryKey = "countryCode",
  includeBranch = false,
  branchKey = "branch",
  includeDateRange = false,
  recentSearchKey,
  onSearch,
  loading = false,
  embedded = false,
}) {
  const session = readSession();
  const environments = environmentChoices(session);
  const identityFields = [
    primaryKey,
    ...(includeBranch ? [branchKey] : []),
    ...(includeDateRange ? ["startDate", "endDate"] : []),
    secondaryKey,
    "environment",
  ];
  const [primaryValue, setPrimaryValue] = useState("");
  const [branchValue, setBranchValue] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [secondaryValue, setSecondaryValue] = useState("");
  const [environment, setEnvironment] = useState(() => initialEnvironment(session));
  const lockedCodes = environment === "Prod"
    ? COUNTRY_CODES.filter((code) => !countryAllowed(session, environment, code))
    : [];
  const [recentSearches, setRecentSearches] = useState(() =>
    getRecentSearches(recentSearchKey),
  );
  const [searchAttempted, setSearchAttempted] = useState(false);
  const canSearch = Boolean(
    primaryValue.trim() &&
      (!includeBranch || branchValue.trim()) &&
      secondaryValue.trim() &&
      environment &&
      !loading,
  );

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSearch) return;

    const searchData = {
      [primaryKey]: primaryValue.trim(),
      ...(includeBranch ? { [branchKey]: branchValue.trim() } : {}),
      ...(includeDateRange ? { startDate, endDate } : {}),
      [secondaryKey]: secondaryValue.trim(),
      environment,
    };
    setRecentSearches(saveRecentSearch(searchData, recentSearchKey, identityFields));
    setSearchAttempted(true);

    if (onSearch) {
      await onSearch(searchData);
    }
  }

  async function handleRecentSearch(item) {
    const requestedEnvironment = item.environment || initialEnvironment(session);
    const isAvailable = environments.some(
      (choice) => choice.id === requestedEnvironment && !choice.disabled,
    );
    setPrimaryValue(item[primaryKey] || "");
    const recentBranch = item[branchKey] || item.branch || "";
    setBranchValue(recentBranch);
    setStartDate(item.startDate || "");
    setEndDate(item.endDate || "");
    const selectedEnvironment = isAvailable ? requestedEnvironment : environment;
    const recentCode = item[secondaryKey] || item.countryCode || "";
    const allowedCode = countryAllowed(session, selectedEnvironment, recentCode)
      ? recentCode
      : "";
    setSecondaryValue(allowedCode);
    setEnvironment(selectedEnvironment);
    setSearchAttempted(true);

    if (onSearch) {
      const recentPrimary = item[primaryKey] || item.orderNumber || "";
      if (
        !recentPrimary.trim() ||
        (includeBranch && !recentBranch.trim()) ||
        !allowedCode ||
        !selectedEnvironment
      ) {
        return;
      }

      await onSearch({
        [primaryKey]: recentPrimary,
        ...(includeBranch ? { [branchKey]: recentBranch } : {}),
        ...(includeDateRange
          ? { startDate: item.startDate || "", endDate: item.endDate || "" }
          : {}),
        [secondaryKey]: recentCode,
        environment: selectedEnvironment,
      });
    }
  }

  function handleClearRecentSearches() {
    clearRecentSearches(recentSearchKey);
    setRecentSearches([]);
  }

  return (
    <div className={embedded ? "relative" : "p-4 md:p-5 max-w-[1400px] mx-auto relative"}>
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
              <h2>{heading || `${title} Search`}</h2>
              <p>
                Search by {primaryLabel.toLowerCase()}
                {includeBranch ? ", branch" : ""}
                {includeDateRange ? ", date range" : ""}, {secondaryLabel.toLowerCase()}, and environment
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className={`dashboard-search-form ${includeBranch ? "dashboard-search-form-order" : ""} ${includeDateRange ? "dashboard-search-form-by-customer" : ""}`}
          >
            <div className="dashboard-search-field">
              <label htmlFor={`${recentSearchKey}-primary`}>{primaryLabel}</label>
              <div className="dashboard-input">
                <FileText size={15} />
                <input
                  id={`${recentSearchKey}-primary`}
                  type="text"
                  value={primaryValue}
                  onChange={(event) => setPrimaryValue(event.target.value)}
                  placeholder={primaryPlaceholder}
                  autoComplete="off"
                  required
                />
              </div>
            </div>

            {includeBranch && (
              <div className="dashboard-search-field">
                <label htmlFor={`${recentSearchKey}-branch`}>Branch</label>
                <div className="dashboard-input">
                  <Building2 size={15} />
                  <input
                    id={`${recentSearchKey}-branch`}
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

            {includeDateRange && (
              <div className="dashboard-search-field">
                <label>Date Range</label>
                <div className="dashboard-date-range">
                  <div className="dashboard-input">
                    <CalendarDays size={15} />
                    <input
                      type="date"
                      aria-label="Start date"
                      value={startDate}
                      max={endDate || undefined}
                      onChange={(event) => setStartDate(event.target.value)}
                    />
                  </div>
                  <span aria-hidden="true">to</span>
                  <div className="dashboard-input">
                    <input
                      type="date"
                      aria-label="End date"
                      value={endDate}
                      min={startDate || undefined}
                      onChange={(event) => setEndDate(event.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="dashboard-search-field">
              <label htmlFor={`${recentSearchKey}-secondary`}>{secondaryLabel}</label>
              <CountryDropdown
                id={`${recentSearchKey}-secondary`}
                value={secondaryValue}
                onChange={setSecondaryValue}
                options={COUNTRY_CODES}
                lockedCodes={lockedCodes}
              />
            </div>

            <div className="dashboard-search-field">
              <label htmlFor={`${recentSearchKey}-environment`}>Environment</label>
              <EnvironmentDropdown
                id={`${recentSearchKey}-environment`}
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

          {searchAttempted && !onSearch && (
            <p className="mt-3 text-xs text-[#64748B]" role="status">
              {title} search is ready for the future module; no backend lookup is connected yet.
            </p>
          )}
        </div>
      </section>

      {!searchAttempted && !onSearch && <RadiusWatermark />}
    </div>
  );
}
