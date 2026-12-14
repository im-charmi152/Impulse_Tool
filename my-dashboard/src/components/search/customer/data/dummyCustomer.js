// Dummy customer record used until the backend endpoint is connected.
// To connect the real API, replace getDummyCustomer() in CustomerDetails.jsx
// with the fetched record. Keys must stay the exact column names.

import { CUSTOMER_FIELD_GROUPS } from "./fieldConfig";

// Stable pseudo-random number from a column name, so dummy values don't change between renders.
function hashKey(key) {
  let hash = 0;
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) % 100000;
  return hash;
}

function sampleValue(key, format) {
  const h = hashKey(key);
  switch (format) {
    case "percent":
      return (h % 10) + 1;
    case "yesno":
      return h % 3 === 0;
    case "date":
      return `2026-${String((h % 9) + 1).padStart(2, "0")}-${String((h % 27) + 1).padStart(2, "0")}`;
    case "number":
      return (h % 40) + 1;
    case "money":
      return (h % 9000) + 100;
    default:
      return "Sample";
  }
}

// Every column gets a value; a few known columns get realistic values.
export function getDummyCustomer({ customerNumber, branch, companyCode, environment }) {
  const record = {};
  Object.values(CUSTOMER_FIELD_GROUPS)
    .flat()
    .flatMap((group) => group.fields)
    .forEach((field) => {
      record[field.key] = sampleValue(field.key, field.format);
    });

  return {
    ...record,
    COMPANY: companyCode || "MD",
    BR_NBR: branch || "60",
    CUST_NBR: customerNumber || "000001",
    STATUS_CUST: "A",
    NAME: "EMPLOYEE CASH SALES 1",
    SORT_CODE: "CASH SAL",
    PARENT_BR_NBR: "10",
    PARENT_CUST_NBR: "54321",
    CONFIG_PRICING: "Standard",
    CUST_TYPE: "Retail",
    BUSINESS_TYPE: "Retail",
    BIG_ACCOUNT: false,
    CURRENCY_CODE: "USD",
    LANGUAGE_CODE: "EN",
    DB_RATING: "A+",
    CR_LIMIT: 25000,
    HI_CR_AMT: 31200,
    OPEN_ORDERS: 12,
    YTD_PAY_AMOUNT: 125450,
    LAST_PYMT_DATE: "2026-11-28",
    LAST_STMT_DATE: "2026-12-02",
    ENVIRONMENT: environment || "Dev",
  };
}
