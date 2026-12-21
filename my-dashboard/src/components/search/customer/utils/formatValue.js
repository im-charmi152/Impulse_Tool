// Shared value formatting for the customer views.
// Values are shown exactly as the database returned them. Nothing is reformatted
// (no added commas, decimals, currency, or % sign). Only blanks get a placeholder.

// Shown wherever a field has no value.
export const EMPTY_DISPLAY = "-";

const YES_VALUES = ["Y", "YES", "1", "TRUE"];

// Control and zero-width characters can pad a stored value and look blank.
const INVISIBLE = /[\s\u0000-\u001F\u007F-\u009F ​-‍⁠﻿]/g;

// A value counts as present only if it has visible text.
export function hasValue(value) {
  if (value === null || value === undefined) return false;
  const text = String(value).replace(INVISIBLE, "");
  return text !== "" && text !== "—";
}

// True when a flag is switched on: Y, YES, 1, or TRUE (any case).
// Used only to pick the colour; the text shown is always the stored code.
export function isFlagOn(value) {
  if (typeof value === "boolean") return value;
  return YES_VALUES.includes(String(value ?? "").trim().toUpperCase());
}

// Returns the DB value as text. The format argument is accepted so existing
// callers still work, but it does not change the displayed text.
export function formatValue(rawValue) {
  if (!hasValue(rawValue)) return EMPTY_DISPLAY;
  if (typeof rawValue === "boolean") return rawValue ? "true" : "false";
  return String(rawValue).trim();
}
