export const ORDER_RECENT_SEARCH_KEY = "impulse_recent_searches";

export function getRecentSearches(storageKey = ORDER_RECENT_SEARCH_KEY) {
  try {
    const saved = localStorage.getItem(storageKey);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(
  searchItem,
  storageKey = ORDER_RECENT_SEARCH_KEY,
  identityFields = ["poNumber", "countryCode", "environment"],
) {
  try {
    const existing = getRecentSearches(storageKey);
    const signature = (item) =>
      JSON.stringify(identityFields.map((field) => item[field] ?? ""));
    const filtered = existing.filter(
      (item) => signature(item) !== signature(searchItem),
    );
    const updated = [
      { ...searchItem, timestamp: new Date().toISOString() },
      ...filtered,
    ].slice(0, 8);

    localStorage.setItem(storageKey, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function clearRecentSearches(storageKey = ORDER_RECENT_SEARCH_KEY) {
  try {
    localStorage.removeItem(storageKey);
  } catch {
    // Ignore storage failures so the UI stays responsive.
  }
}
