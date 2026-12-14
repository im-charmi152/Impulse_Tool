// Turns the column groups into the field objects the views render:
// { key, label, format }. The key is always the exact column name.

import { COLUMN_GROUPS } from "./columnGroups";

// Friendly labels for the most common columns. Anything not listed gets a
// label derived from the column name (e.g. CR_LIMIT -> "Cr Limit").
const LABEL_OVERRIDES = {
  COMPANY: "Company",
  BR_NBR: "Branch Number",
  CUST_NBR: "Customer Number",
  STATUS_CUST: "Status",
  NAME: "Customer Name",
  SORT_CODE: "Sort Code",
  PARENT_BR_NBR: "Parent Branch",
  PARENT_CUST_NBR: "Parent Customer",
  CONFIG_PRICING: "Config Pricing",
  CUST_TYPE: "Customer Type",
  DB_RATING: "Credit Rating",
  CR_LIMIT: "Credit Limit",
  OPEN_ORDERS: "Open Orders",
  YTD_PAY_AMOUNT: "YTD Payments",
  LAST_PYMT_DATE: "Last Payment Date",
  LAST_STMT_DATE: "Last Statement Date",
  CURRENCY_CODE: "Currency",
  LANGUAGE_CODE: "Language Code",
  BUSINESS_TYPE: "Business Type",
  BIG_ACCOUNT: "Big Account",
};

// Turns a column name into a readable label, e.g. "AR_RISK_CLASS" -> "Ar Risk Class".
function humanize(key) {
  return key
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

// Chooses how a value is shown, from the column name pattern.
export function inferFormat(key) {
  if (/PCT/.test(key)) return "percent";
  if (/(_SW|_FLG|_FLAG|_IND)$|^IS_|^PRINT_/.test(key)) return "yesno";
  if (/DATE|_TS$/.test(key)) return "date";
  if (/_CNT$|CALLS$|DAYS|NBR_OF|COUNT|NUMBER|_NBR$|TIMES_OVER|^OPEN_ORDERS$|^YTD_PAY_NBR$|^T2_NBR_STORES$|CUSMSC/.test(key)) return "number";
  if (/AMT|LIMIT|TOTAL|BALANCE|PAY_AMOUNT|PAYMENTS|REVENUE|CASH|DISPUTED|^AGE_\d|VALUE$|CHARGE$|RATE$|LAST_STMT_BAL|OVC_CHARGE|CR_ORDER_TOTAL/.test(key)) return "money";
  return "text";
}

function toField(key) {
  return {
    key,
    label: LABEL_OVERRIDES[key] || humanize(key),
    format: inferFormat(key),
  };
}

// Field groups per tab, in the shape the views read: { [tabId]: [{ title, fields }] }.
export const CUSTOMER_FIELD_GROUPS = Object.fromEntries(
  Object.entries(COLUMN_GROUPS).map(([tab, groups]) => [
    tab,
    groups.map((group) => ({
      title: group.title,
      fields: group.keys.map(toField),
    })),
  ]),
);
