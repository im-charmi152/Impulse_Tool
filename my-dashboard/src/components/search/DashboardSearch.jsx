import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { countryAllowed, environmentChoices, readSession } from "../../auth/accessSession";
import RecentSearches from "./RecentSearches";
import {
  clearRecentSearches,
  getRecentSearches,
  saveRecentSearch,
  ORDER_RECENT_SEARCH_KEY,
} from "./recentSearchStorage";

import {
  Search,
  Globe2,
  FileText,
  Sparkles,
  ChevronDown,
  Check,
  X,
  Server,
} from "lucide-react";

const SALES_ORDER_RECENT_SEARCH_KEY = "radius_sales_order_recent_searches";
const DEFAULT_ENVIRONMENT = "Prod";

export const COUNTRY_CODES = [
  "AE",
  "AR",
  "AT",
  "AU",
  "AX",
  "BE",
  "BI",
  "BL",
  "BP",
  "BR",
  "CH",
  "CL",
  "CN",
  "CO",
  "CP",
  "DE",
  "DK",
  "EC",
  "EH",
  "ES",
  "FI",
  "FR",
  "FT",
  "HK",
  "HU",
  "IA",
  "ID",
  "IE",
  "IN",
  "IT",
  "JP",
  "KR",
  "LK",
  "MD",
  "MX",
  "MY",
  "NL",
  "NO",
  "NZ",
  "PE",
  "PH",
  "PL",
  "PT",
  "SE",
  "SG",
  "TH",
  "TW",
  "UK",
  "UY",
  "VN",
  "X5",
  "X6",
  "YM",
  "ZA",
  "Z3",
];

/* =========================================================
 *   COUNTRY NAMES
 * ========================================================= */

const COUNTRY_NAMES = {
  AE: "United Arab Emirates",
  AR: "Argentina",
  AT: "Austria",
  AU: "Australia",
  AX: "Singapore - obsolete",
  BE: "Belgium",
  BI: "India",
  BL: "Saint Barthélemy",
  BP: "Brazil - Sao Paulo",
  BR: "Brazil",
  CH: "Switzerland",
  CL: "Chile",
  CN: "China",
  CO: "Colombia",
  CP: "Pan Europe",
  DE: "Germany",
  DK: "Denmark - obsolete",
  EC: "Ecuador",
  EH: "China",
  ES: "Spain",
  FI: "Finland - obsolete",
  FR: "France",
  FT: "Canada",
  HK: "China - Hong Kong",
  HU: "Hungary",
  IA: "India",
  ID: "Indonesia",
  IE: "Ireland",
  IN: "Singapore - India Export obsolete",
  IT: "Italy",
  JP: "Japan",
  KR: "South Korea",
  LK: "Sri Lanka",
  MD: "United States",
  MX: "Mexico",
  MY: "Malaysia - obsolete",
  NL: "Netherlands",
  NO: "Norway - obsolete",
  NZ: "New Zealand",
  PE: "Peru",
  PH: "Philippines",
  PL: "Poland",
  PT: "Portugal",
  SE: "Sweden",
  SG: "Singapore - obsolete",
  TH: "Thailand",
  TW: "China - Hong Kong 2",
  UK: "Great Britain",
  UY: "Uruguay",
  VN: "Vietnam",
  X5: "X5",
  X6: "X6",
  YM: "China",
  ZA: "South Africa",
  Z3: "Latin America",
};

/*
 * Codes such as BP, CP, FT, IA, X5, X6, YM and Z3
 * are left as codes because they may be application-specific.
 *
 * Add their real business names here if required.
 */

function getCountryName(code) {
  return COUNTRY_NAMES[code] || code;
}


/* =========================================================
   RECENT SEARCHES
   ========================================================= */

/* =========================================================
   COUNTRY DROPDOWN
   ========================================================= */

export function CountryDropdown({
  value,
  onChange,
  options,
  lockedCodes = [],
  id = "dashboard-environment",
}) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  /* -------------------------------------------------------
     CLOSE ON OUTSIDE CLICK
     ------------------------------------------------------- */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {
        setOpen(false);
        setSearchValue("");
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);


  /* -------------------------------------------------------
     ESCAPE TO CLOSE
     ------------------------------------------------------- */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setSearchValue("");
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);


  /* -------------------------------------------------------
     FOCUS SEARCH WHEN OPEN
     ------------------------------------------------------- */

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [open]);


  /* -------------------------------------------------------
     SELECTED COUNTRY
     ------------------------------------------------------- */

  const locked = new Set(lockedCodes.map((code) => String(code).toUpperCase()));

  const selectedCountry = options.find(
    (country) => country === value
  );


  /* -------------------------------------------------------
     FILTER OPTIONS
     ------------------------------------------------------- */

  const matchedOptions = options.filter(
    (country) => {
      const code = country.toLowerCase();

      const name = getCountryName(
        country
      ).toLowerCase();

      const query =
        searchValue.trim().toLowerCase();

      if (!query) {
        return true;
      }

      return (
        code.includes(query) ||
        name.includes(query)
      );
    }
  );

  const filteredOptions = [
    ...matchedOptions.filter((country) => !locked.has(country)),
    ...matchedOptions.filter((country) => locked.has(country)),
  ];


  /* -------------------------------------------------------
     SELECT COUNTRY
     ------------------------------------------------------- */

  const handleSelect = (country) => {
    if (locked.has(country)) return;

    onChange(country);

    setOpen(false);
    setSearchValue("");
  };


  /* -------------------------------------------------------
     TRIGGER KEYBOARD
     ------------------------------------------------------- */

  const handleTriggerKeyDown = (event) => {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();

      setOpen((current) => !current);
    }
  };


  return (
    <div
      ref={dropdownRef}
      className="dashboard-country-dropdown"
    >

      {/* =================================================
          TRIGGER
          ================================================= */}

      <button
        type="button"
        id={id}
        className={`dashboard-country-trigger ${
          open ? "is-open" : ""
        }`}
        onClick={() =>
          setOpen((current) => !current)
        }
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
      >

        <span className="dashboard-country-trigger-icon">
          <Globe2 size={15} />
        </span>


        {selectedCountry ? (
          <span className="dashboard-country-selected">

            <span className="dashboard-country-code">
              {selectedCountry}
            </span>

            <span className="dashboard-country-name">
              {getCountryName(
                selectedCountry
              )}
            </span>

          </span>
        ) : (
          <span className="dashboard-country-placeholder">
            Select Company Code
          </span>
        )}


        <ChevronDown
          size={15}
          className={`dashboard-country-chevron ${
            open ? "is-open" : ""
          }`}
        />

      </button>


      {/* =================================================
          DROPDOWN MENU
          ================================================= */}

      {open && (
        <div className="dashboard-country-menu">

          {/* SEARCH */}

          <div className="dashboard-country-search">

            <div className="dashboard-country-search-box">

              <Search size={13} />

              <input
                ref={searchInputRef}
                type="text"
                value={searchValue}
                onChange={(event) =>
                  setSearchValue(
                    event.target.value
                  )
                }
                placeholder="Search country or code..."
                autoComplete="off"
              />

            </div>

          </div>


          {/* OPTIONS */}

          <div
            className="dashboard-country-options"
            role="listbox"
          >

            {filteredOptions.length > 0 ? (

              filteredOptions.map(
                (country) => {
                  const isSelected =
                    country === value;
                  const isLocked = locked.has(country);

                  return (
                    <button
                      key={country}
                      type="button"
                      role="option"
                      aria-selected={
                        isSelected
                      }
                      aria-disabled={isLocked}
                      disabled={isLocked}
                      className={`dashboard-country-option ${
                        isSelected
                          ? "is-selected"
                          : ""
                      } ${isLocked ? "is-disabled" : ""}`}
                      onClick={() =>
                        handleSelect(country)
                      }
                    >

                      {/* CODE */}

                      <span className="dashboard-country-option-code">
                        {country}
                      </span>


                      {/* NAME */}

                      <span className="dashboard-country-option-name">
                        {getCountryName(
                          country
                        )}
                        {isLocked ? " (locked)" : ""}
                      </span>


                      {/* CHECK */}

                      {isSelected && (
                        <span className="dashboard-country-check">
                          <Check size={11} />
                        </span>
                      )}

                    </button>
                  );
                }
              )

            ) : (

              <div className="dashboard-country-empty">

                <div className="dashboard-country-empty-icon">
                  <Search size={13} />
                </div>

                <span>
                  No country found
                </span>

              </div>

            )}

          </div>

        </div>
      )}

    </div>
  );
}


/* =========================================================
   ENVIRONMENT DROPDOWN
   ========================================================= */

export function EnvironmentDropdown({
  value,
  onChange,
  options,
  id = "dashboard-environment",
}) {
  const [open, setOpen] = useState(false);
  const [lockPop, setLockPop] = useState(null);

  const dropdownRef = useRef(null);

  function hideLockPop() {
    setLockPop(null);
  }

  function showLockPop(environment, element) {
    if (!environment.hint) {
      setLockPop(null);
      return;
    }
    const menu = element.closest(".dashboard-country-menu") || element;
    const rect = menu.getBoundingClientRect();
    const width = Math.max(rect.width, 280);
    const margin = 12;
    let left = rect.left;
    if (left + width > window.innerWidth - margin) {
      left = Math.max(margin, window.innerWidth - width - margin);
    }
    const estimatedHeight = 108;
    let top = rect.bottom + 8;
    if (top + estimatedHeight > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - estimatedHeight - 8);
    }
    setLockPop({
      text: environment.hint,
      top,
      left,
      width,
    });
  }

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  useEffect(() => {
    if (!open) setLockPop(null);
  }, [open]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const selectedEnvironment = options.find(
    (environment) => environment.id === value
  );

  const handleSelect = (environment) => {
    if (environment.disabled) return;
    onChange(environment.id);

    setOpen(false);
  };

  const handleTriggerKeyDown = (event) => {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();

      setOpen((current) => !current);
    }
  };

  return (
    <div
      ref={dropdownRef}
      className="dashboard-country-dropdown"
    >
      <button
        type="button"
        id={id}
        className={`dashboard-country-trigger ${
          open ? "is-open" : ""
        }`}
        onClick={() =>
          setOpen((current) => !current)
        }
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="dashboard-country-trigger-icon">
          <Server size={15} />
        </span>

        {selectedEnvironment ? (
          <span className="dashboard-country-name">
            {selectedEnvironment.id === "Qa"
              ? "QU"
              : selectedEnvironment.label}
          </span>
        ) : (
          <span className="dashboard-country-placeholder">
            Select Environment
          </span>
        )}

        <ChevronDown
          size={15}
          className={`dashboard-country-chevron ${
            open ? "is-open" : ""
          }`}
        />
      </button>

      {open && (
        <div className="dashboard-country-menu">
          <div
            className="dashboard-country-options"
            role="listbox"
          >
            {options.map((environment) => {
              const isSelected =
                environment.id === value;
              const showHint = Boolean(environment.disabled && environment.hint);

              return (
                <button
                  key={environment.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={environment.disabled}
                  disabled={environment.disabled && !showHint}
                  className={`dashboard-country-option ${
                    isSelected
                      ? "is-selected"
                      : ""
                  } ${environment.disabled ? "is-disabled" : ""}`}
                  onMouseEnter={(event) =>
                    showLockPop(environment, event.currentTarget)
                  }
                  onMouseLeave={hideLockPop}
                  onFocus={(event) =>
                    showLockPop(environment, event.currentTarget)
                  }
                  onBlur={hideLockPop}
                  onClick={(event) => {
                    if (showHint) {
                      showLockPop(environment, event.currentTarget);
                      return;
                    }
                    handleSelect(environment);
                  }}
                >
                  <span className="dashboard-country-option-code">
                    ENV
                  </span>

                  <span className="dashboard-country-option-name">
                    {environment.id === "Qa" ? "QU" : environment.label}
                  </span>

                  {isSelected && (
                    <span className="dashboard-country-check">
                      <Check size={11} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {lockPop &&
        createPortal(
          <div
            className="env-lock-pop"
            role="tooltip"
            style={{
              top: lockPop.top,
              left: lockPop.left,
              width: lockPop.width,
            }}
          >
            <strong>Production Registration</strong>
            <p>{lockPop.text}</p>
          </div>,
          document.body,
        )}
    </div>
  );
}


function OrderSearchTypeDropdown({ value, onChange, id }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const options = [
    { id: "customer-po", label: "Customer PO" },
    { id: "sales-order", label: "Sales Order" },
  ];
  const selected = options.find((option) => option.id === value);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="dashboard-country-dropdown">
      <button
        type="button"
        id={id}
        className={`dashboard-country-trigger ${open ? "is-open" : ""}`}
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-options`}
      >
        <span className="dashboard-country-trigger-icon">
          <FileText size={15} />
        </span>
        <span className="dashboard-country-name">{selected?.label}</span>
        <ChevronDown
          size={15}
          className={`dashboard-country-chevron ${open ? "is-open" : ""}`}
        />
      </button>
      {open && (
        <div id={`${id}-options`} className="dashboard-country-menu" role="listbox">
          <div className="dashboard-country-options">
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={value === option.id}
                className={`dashboard-country-option ${value === option.id ? "is-selected" : ""}`}
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
              >
                <span className="dashboard-country-option-name">{option.label}</span>
                {value === option.id && (
                  <span className="dashboard-country-check"><Check size={11} /></span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


/* =========================================================
   DASHBOARD SEARCH
   ========================================================= */

export default function DashboardSearch({
  onSearch,
  onReset,
  loading = false,
}) {
  const [searchType, setSearchType] = useState("customer-po");
  const [orderNumber, setOrderNumber] = useState("");
  const [branchNumber, setBranchNumber] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [environment, setEnvironment] = useState(() => {
    const session = readSession();
    return session?.mode === "guest" ? "Dev" : DEFAULT_ENVIRONMENT;
  });
  const [recentSearches, setRecentSearches] = useState(() => {
    const customerPo = getRecentSearches(ORDER_RECENT_SEARCH_KEY).map((item) => ({
      ...item,
      searchType: "customer-po",
    }));
    const salesOrders = getRecentSearches(SALES_ORDER_RECENT_SEARCH_KEY).map((item) => ({
      ...item,
      searchType: "sales-order",
    }));
    return [...customerPo, ...salesOrders]
      .sort((left, right) => (right.timestamp || "").localeCompare(left.timestamp || ""))
      .slice(0, 8);
  });

  const session = readSession();
  const lockedCodes = environment === "Prod"
    ? COUNTRY_CODES.filter((code) => !countryAllowed(session, environment, code))
    : [];
  const isSalesOrder = searchType === "sales-order";
  const canSearch = Boolean(
    orderNumber.trim() &&
      (!isSalesOrder || branchNumber.trim()) &&
      countryCode.trim() &&
      countryAllowed(session, environment, countryCode) &&
      environment &&
      !loading,
  );

  const handleTypeChange = (nextType) => {
    if (nextType === searchType) return;
    setSearchType(nextType);
    setOrderNumber("");
    setBranchNumber("");
    setValidationMessage("");
    onReset?.();
  };

  const buildSearchData = (number, branch, type, code, env) =>
    type === "sales-order"
      ? {
          orderNumber: number.trim(),
          branchNbr: branch.trim(),
          countryCode: code.trim().toUpperCase(),
          environment: env,
        }
      : {
          poNumber: number.trim(),
          orderNbr: "",
          countryCode: code.trim().toUpperCase(),
          environment: env,
        };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSearch) {
      setValidationMessage(
        isSalesOrder
          ? "Enter a Sales Order Number, Branch Number, Company Code, and Environment."
          : "Enter a Customer PO Number, Company Code, and Environment.",
      );
      return;
    }

    const searchData = buildSearchData(orderNumber, branchNumber, searchType, countryCode, environment);
    const storageKey = isSalesOrder ? SALES_ORDER_RECENT_SEARCH_KEY : ORDER_RECENT_SEARCH_KEY;
    const identityFields = isSalesOrder
      ? ["orderNumber", "branchNbr", "countryCode", "environment"]
      : ["poNumber", "orderNbr", "countryCode", "environment"];
    saveRecentSearch({ ...searchData, searchType }, storageKey, identityFields);
    const customerPo = getRecentSearches(ORDER_RECENT_SEARCH_KEY).map((item) => ({ ...item, searchType: "customer-po" }));
    const salesOrders = getRecentSearches(SALES_ORDER_RECENT_SEARCH_KEY).map((item) => ({ ...item, searchType: "sales-order" }));
    setRecentSearches([...customerPo, ...salesOrders]
      .sort((left, right) => (right.timestamp || "").localeCompare(left.timestamp || ""))
      .slice(0, 8));
    setValidationMessage("");
    await onSearch?.(searchData);
  };

  const handleRecentSearch = async (item) => {
    const type = item.searchType || (item.poNumber ? "customer-po" : "sales-order");
    const number = type === "sales-order"
      ? item.orderNumber || item.orderNbr || ""
      : item.poNumber || "";
    const branch = item.branchNbr || item.branch || "";
    const requestedEnvironment = item.environment || DEFAULT_ENVIRONMENT;
    const availableEnvironment = environmentChoices(session).some(
      (choice) => choice.id === requestedEnvironment && !choice.disabled,
    );
    const selectedEnvironment = availableEnvironment ? requestedEnvironment : environment;
    const code = item.countryCode || item.companyCode || "";

    setSearchType(type);
    setOrderNumber(number);
    setBranchNumber(type === "sales-order" ? branch : "");
    setEnvironment(selectedEnvironment);
    setValidationMessage("");

    if (!number.trim() || (type === "sales-order" && !branch.trim()) ||
        !countryAllowed(session, selectedEnvironment, code)) {
      setCountryCode("");
      return;
    }

    setCountryCode(code);
    const recentSearchData = buildSearchData(number, branch, type, code, selectedEnvironment);
    if (type === "customer-po" && item.orderNbr) {
      recentSearchData.orderNbr = item.orderNbr;
    }
    await onSearch?.(recentSearchData);
  };

  const handleClearRecentSearches = () => {
    clearRecentSearches(ORDER_RECENT_SEARCH_KEY);
    clearRecentSearches(SALES_ORDER_RECENT_SEARCH_KEY);
    setRecentSearches([]);
  };

  return (
    <section className="dashboard-search-area">

      {/* ===================================================
          DECORATIVE BACKGROUND
          =================================================== */}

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


      {/* ===================================================
          SEARCH CARD
          =================================================== */}

      <div className="dashboard-search-card">

        {/* TITLE */}

        <div className="dashboard-search-title">

          <div className="dashboard-search-icon">
            <Sparkles size={17} />
          </div>

          <div>

            <h2>Order Search</h2>

            <p>
              Search by Customer PO or Sales Order with Company Code and Environment
            </p>

          </div>

        </div>


        {/* =================================================
            FORM
            ================================================= */}

        <form
          onSubmit={handleSubmit}
          className={`dashboard-search-form dashboard-search-form-order-search ${isSalesOrder ? "dashboard-search-form-sales-order" : ""}`}
        >

          <div className="dashboard-search-field">
            <label htmlFor="dashboard-order-search-type">Search Type</label>
            <OrderSearchTypeDropdown
              id="dashboard-order-search-type"
              value={searchType}
              onChange={handleTypeChange}
            />
          </div>

          <div className="dashboard-search-field">
            <label htmlFor="dashboard-order-number">
              {isSalesOrder ? "Sales Order Number" : "Customer PO Number"}
            </label>
            <div className="dashboard-input">
              <FileText size={15} />
              <input
                id="dashboard-order-number"
                type="text"
                value={orderNumber}
                onChange={(event) => {
                  setOrderNumber(event.target.value);
                  setValidationMessage("");
                }}
                placeholder={isSalesOrder ? "Enter Sales Order Number" : "Enter Customer PO Number"}
                maxLength={24}
                autoComplete="off"
                required
              />
              {orderNumber && (
                <button
                  type="button"
                  className="dashboard-input-clear"
                  onClick={() => {
                    setOrderNumber("");
                    setValidationMessage("");
                  }}
                  aria-label="Clear order number"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          {isSalesOrder && (
            <div className="dashboard-search-field">
              <label htmlFor="dashboard-branch-number">Branch Number</label>
              <div className="dashboard-input">
                <FileText size={15} />
                <input
                  id="dashboard-branch-number"
                  type="text"
                  value={branchNumber}
                  onChange={(event) => {
                    setBranchNumber(event.target.value);
                    setValidationMessage("");
                  }}
                  placeholder="Enter Branch"
                  autoComplete="off"
                  required
                />
              </div>
            </div>
          )}

          {/* =================================================
              COUNTRY
              ================================================= */}

          <div className="dashboard-search-field">

            <label>
              Company Code
            </label>

            <CountryDropdown
              value={countryCode}
              onChange={(next) => {
                setCountryCode(next);
                setValidationMessage("");
              }}
              options={COUNTRY_CODES}
              lockedCodes={lockedCodes}
            />

          </div>


          {/* =================================================
              ENVIRONMENT
              ================================================= */}

          <div className="dashboard-search-field">

            <label htmlFor="dashboard-environment">
              Environment
            </label>

            <EnvironmentDropdown
              value={environment}
              onChange={(next) => {
                setEnvironment(next);
                setValidationMessage("");
                if (!countryAllowed(readSession(), next, countryCode)) {
                  setCountryCode("");
                }
              }}
              options={environmentChoices(session)}
            />

          </div>


          {/* =================================================
              SEARCH BUTTON
              ================================================= */}

          <div className="dashboard-search-field dashboard-search-submit-field">
            <span className="dashboard-search-field-spacer" aria-hidden="true" />
            <button
              type="submit"
              disabled={!canSearch}
              className="dashboard-search-button"
              aria-label={loading ? "Searching orders" : "Search order"}
              title={loading ? "Searching orders" : "Search order"}
            >
              {loading ? <span className="search-spinner" /> : <Search size={15} />}
            </button>
          </div>

        </form>

        {validationMessage && (
          <p className="dashboard-search-validation" role="alert">
            {validationMessage}
          </p>
        )}


        {/* =================================================
            RECENT SEARCHES
            ================================================= */}

        <RecentSearches
          items={recentSearches}
          onSelect={handleRecentSearch}
          onClear={handleClearRecentSearches}
        />

      </div>

    </section>
  );
}