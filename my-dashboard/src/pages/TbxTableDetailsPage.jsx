import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
} from "lucide-react";
import { getTbxTableRows } from "../services/tbxApi";
import { TBX_CATEGORIES } from "../data/tbxTables";

const PAGE_SIZE = 25;
const EMPTY_ROWS = [];

function responseValue(response, camelCase, pascalCase, fallback) {
  return response?.[camelCase] ?? response?.[pascalCase] ?? fallback;
}

function displayValue(value) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function unwrapTbxResponse(response) {
  let payload = response;
  for (let depth = 0; depth < 3; depth += 1) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) break;
    if (
      Array.isArray(payload.rows) ||
      Array.isArray(payload.Rows) ||
      Array.isArray(payload.columns) ||
      Array.isArray(payload.Columns)
    ) {
      return payload;
    }
    payload = payload.data ?? payload.Data ?? payload.result ?? payload.Result;
  }
  return payload;
}

function getActualColumns(columnMetadata, rows) {
  const recordColumns = [
    ...new Set(
      rows.flatMap((row) =>
        row && typeof row === "object" && !Array.isArray(row)
          ? Object.keys(row)
          : [],
      ),
    ),
  ];
  if (recordColumns.length > 0) return recordColumns;

  if (!Array.isArray(columnMetadata)) return [];
  return columnMetadata
    .map((column) =>
      typeof column === "string"
        ? column
        : column?.name ?? column?.Name ?? column?.key ?? column?.Key,
    )
    .filter((column) => typeof column === "string" && column.length > 0);
}

function getBackHash(category, companyCode, environment) {
  const params = new URLSearchParams({
    category: TBX_CATEGORIES.some((item) => item.id === category)
      ? category
      : TBX_CATEGORIES[0].id,
  });
  if (companyCode) params.set("companyCode", companyCode);
  if (environment) params.set("environment", environment);
  return `#/app/tbx?${params.toString()}`;
}

export default function TbxTableDetailsPage({ searchParams }) {
  const tableName = searchParams.get("tableName") || "";
  const companyCode = searchParams.get("companyCode") || "";
  const environment = searchParams.get("environment") || "";
  const category = searchParams.get("category") || TBX_CATEGORIES[0].id;
  const displayTableName = tableName.replace(/^VSAM_/i, "");
  const missingContext = !tableName || !companyCode || !environment;
  const requestKey = JSON.stringify([tableName, companyCode, environment]);
  const [requestState, setRequestState] = useState(null);
  const [page, setPage] = useState(1);
  const [layout, setLayout] = useState("table");
  const [expandedRecords, setExpandedRecords] = useState(() => new Set());
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    if (missingContext) return undefined;

    const controller = new AbortController();

    getTbxTableRows(
      { tableName, countryCode: companyCode, environment },
      controller.signal,
    )
      .then((data) => {
        if (controller.signal.aborted) return;
        const normalized = unwrapTbxResponse(data);
        const responseRows = responseValue(normalized, "rows", "Rows", []);
        const responseColumns = getActualColumns(
          responseValue(normalized, "columns", "Columns", []),
          Array.isArray(responseRows) ? responseRows : [],
        );
        setRequestState({
          key: requestKey,
          status: "success",
          result: normalized,
          errorMessage: "",
        });
        setLayout(responseColumns.length === 1 ? "tiles" : "table");
        setPage(1);
        setExpandedRecords(new Set());
        setSelectedRecord(null);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        const responseData = error.response?.data;
        setRequestState({
          key: requestKey,
          status: "error",
          result: null,
          errorMessage:
            responseData?.detail ||
            responseData?.message ||
            responseData?.title ||
            error.message ||
            "Unable to load this TBX table.",
        });
      });

    return () => controller.abort();
  }, [tableName, companyCode, environment, missingContext, requestKey]);

  const currentRequest = requestState?.key === requestKey ? requestState : null;
  const result = currentRequest?.result ?? null;
  const status = missingContext ? "error" : currentRequest?.status ?? "loading";
  const errorMessage = missingContext
    ? "The table, Company Code, or Environment is missing. Return to TBX Setups and select them again."
    : currentRequest?.errorMessage ?? "";
  const rawRows = responseValue(result, "rows", "Rows", []);
  const rows = Array.isArray(rawRows) ? rawRows : EMPTY_ROWS;
  const columns = getActualColumns(
    responseValue(result, "columns", "Columns", []),
    rows,
  );
  const rowCount = responseValue(result, "rowCount", "RowCount", rows.length);
  const truncated = responseValue(result, "truncated", "Truncated", false);
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const visibleRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const rangeStart = rows.length ? (page - 1) * PAGE_SIZE + 1 : 0;
  const rangeEnd = Math.min(page * PAGE_SIZE, rows.length);
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0F172A]">
      <main className="max-w-[1440px] mx-auto p-4 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h1 className="text-lg font-bold text-[#0033A0]">{displayTableName || "TBX Table Details"}</h1>
            <p className="text-xs text-[#64748B] mt-1">TBX table records</p>
          </div>
          <button
            type="button"
            onClick={() => {
              const fallbackHash = getBackHash(category, companyCode, environment);
              window.close();
              window.setTimeout(() => {
                if (!window.closed) {
                  window.location.hash = fallbackHash;
                }
              }, 0);
            }}
            className="flex items-center gap-1.5 text-xs font-medium text-white bg-[#0033A0] rounded-md px-3 py-2 hover:bg-[#002580]"
          >
            <ArrowLeft size={13} />
            Back to TBX Setups
          </button>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 mb-4 flex flex-wrap items-center gap-x-8 gap-y-3 bg-gradient-to-r from-[#EFF6FF] via-white to-[#F8FAFC] px-5 py-5 md:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-[#64748B]">Company Code</p>
            <p className="mt-1 text-sm font-medium text-[#0F172A]">{companyCode || "—"}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-[#64748B]">Environment</p>
            <p className="mt-1 text-sm font-medium text-[#0F172A]">{environment || "—"}</p>
          </div>
        </div>

        <section className="enterprise-card overflow-hidden p-4 md:p-5" aria-label="TBX table records">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-sm font-semibold text-[#0F172A]">Table Records</h2>
            {status === "success" && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs text-[#64748B]">{rowCount} records</span>
                <div
                  className="inline-flex rounded-md border border-[#D6E4F7] bg-[#F8FAFC] p-0.5"
                  role="group"
                  aria-label="Record layout"
                >
                  {[
                    { id: "table", label: "Table" },
                    { id: "tiles", label: "Tiles" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={layout === option.id}
                      onClick={() => {
                        setLayout(option.id);
                        if (option.id !== "table") {
                          setSelectedRecord(null);
                        }
                      }}
                      className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                        layout === option.id
                          ? "bg-white text-[#0F6CBD] shadow-sm"
                          : "text-[#64748B] hover:text-[#0F172A]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {status === "loading" && (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-[#64748B]" role="status">
              <Loader2 size={18} className="animate-spin text-[#0F6CBD]" />
              Loading table records…
            </div>
          )}

          {(status === "error" || missingContext) && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {missingContext
                ? "The table, Company Code, or Environment is missing. Return to TBX Setups and select them again."
                : errorMessage}
            </div>
          )}

          {status === "success" && rows.length === 0 && (
            <div className="py-12 text-center text-sm text-[#64748B]">
              No records found for this Company Code.
            </div>
          )}

          {status === "success" && rows.length > 0 && (
            <>
              {layout === "tiles" ? (
                columns.length === 1 ? (
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2">
                    {visibleRows.map((row, index) => (
                      <article
                        key={`${page}-${index}`}
                        className="enterprise-card flex min-h-11 items-center justify-center px-3 py-2 text-center text-sm font-semibold text-[#0F172A] break-words"
                      >
                        {displayValue(row[columns[0]] ?? row[columns[0].toLowerCase()])}
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleRows.map((row, index) => {
                      const recordIndex = (page - 1) * PAGE_SIZE + index;
                      const isExpanded = expandedRecords.has(recordIndex);
                      const shownColumns =
                        isExpanded || columns.length <= 4
                          ? columns
                          : columns.slice(0, 4);
                      const fieldsId = `tbx-record-fields-${recordIndex}`;

                      return (
                        <article
                          key={recordIndex}
                          className="enterprise-card p-3 md:p-4"
                        >
                          <dl id={fieldsId} className="space-y-2">
                            {shownColumns.map((column) => (
                              <div
                                key={column}
                                className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-x-3 border-b border-[#E2E8F0] pb-2 last:border-0 last:pb-0"
                              >
                                <dt className="break-words text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
                                  {column}
                                </dt>
                                <dd className="min-w-0 break-all text-right text-xs text-[#0F172A]">
                                  {displayValue(row[column] ?? row[column.toLowerCase()])}
                                </dd>
                              </div>
                            ))}
                          </dl>
                          {columns.length > 4 && (
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              aria-controls={fieldsId}
                              onClick={() =>
                                setExpandedRecords((current) => {
                                  const next = new Set(current);
                                  if (next.has(recordIndex)) {
                                    next.delete(recordIndex);
                                  } else {
                                    next.add(recordIndex);
                                  }
                                  return next;
                                })
                              }
                              className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#0F6CBD] transition-colors hover:text-[#0033A0]"
                            >
                              {isExpanded
                                ? "View less"
                                : `View ${columns.length - 4} more`}
                              <ChevronDown
                                size={13}
                                className={`transition-transform ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )
              ) : (
                <div className="flex min-w-0 flex-col gap-3 xl:flex-row">
                  <div className="min-w-0 flex-1 transition-[width] duration-300">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-max text-xs">
                        <thead>
                          <tr className="bg-[#F8FAFC] border-b border-[#D6E4F7]">
                            {columns.map((column) => (
                              <th
                                key={column}
                                scope="col"
                                className="text-left px-3 py-2 font-semibold text-[#6B7280] text-[10px] uppercase tracking-wide whitespace-nowrap"
                              >
                                {column}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {visibleRows.map((row, index) => {
                            const recordIndex = (page - 1) * PAGE_SIZE + index;
                            const isSelected = selectedRecord?.index === recordIndex;

                            return (
                              <tr
                                key={`${page}-${index}`}
                                tabIndex={0}
                                aria-selected={isSelected}
                                onClick={() => setSelectedRecord({ record: row, index: recordIndex })}
                                onKeyDown={(event) => {
                                  if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    setSelectedRecord({ record: row, index: recordIndex });
                                  }
                                }}
                                className={`border-b border-[#D6E4F7] last:border-0 cursor-pointer transition-colors ${
                                  isSelected
                                    ? "bg-[#EAF3FF] hover:bg-[#EAF3FF]"
                                    : "hover:bg-[#EFF6FF]"
                                }`}
                              >
                                {columns.map((column) => (
                                  <td
                                    key={`${page}-${index}-${column}`}
                                    className="px-3 py-2 text-[#475569] whitespace-nowrap"
                                  >
                                    {displayValue(row[column] ?? row[column.toLowerCase()])}
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <aside
                    aria-label="Record Viewer"
                    aria-hidden={!selectedRecord}
                    className={`min-w-0 shrink-0 overflow-hidden transition-all duration-300 ease-out ${
                      selectedRecord
                        ? "fixed inset-y-0 right-0 z-50 w-full translate-x-0 opacity-100 sm:w-[min(78vw,420px)] xl:static xl:inset-y-auto xl:right-auto xl:z-auto xl:w-[360px]"
                        : "pointer-events-none fixed inset-y-0 right-0 z-50 w-full translate-x-full opacity-0 sm:w-[min(78vw,420px)] xl:static xl:inset-y-auto xl:right-auto xl:z-auto xl:w-0 xl:translate-x-4"
                    }`}
                  >
                    {selectedRecord && (
                      <div className="flex h-full w-full flex-col overflow-hidden border-l border-[#D6E4F7] bg-white shadow-2xl xl:h-[calc(100vh-16rem)] xl:min-h-[360px] xl:rounded-xl xl:border">
                        <div className="flex flex-shrink-0 items-center justify-between border-b border-[#D6E4F7] bg-[#0F6CBD] px-4 py-3">
                          <div>
                            <h3 className="text-sm font-semibold text-white">
                              Record Viewer
                            </h3>
                            <p className="mt-0.5 text-[10px] text-blue-100">
                              Record {selectedRecord.index + 1} of {rows.length}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedRecord(null)}
                            aria-label="Close Record Viewer"
                            className="rounded-md p-1.5 text-blue-100 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
                          <dl className="space-y-2">
                            {columns.map((column) => (
                              <div
                                key={column}
                                className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 transition-colors hover:border-[#0F6CBD]/30"
                              >
                                <dt className="text-[9px] font-semibold uppercase tracking-wide text-[#64748B]">
                                  {column}
                                </dt>
                                <dd className="mt-1 break-words text-xs leading-relaxed text-[#0F172A]">
                                  {displayValue(
                                    selectedRecord.record[column] ??
                                      selectedRecord.record[column.toLowerCase()],
                                  )}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    )}
                  </aside>
                </div>
              )}

              {truncated && (
                <p className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800" role="status">
                  Results are limited by the server; additional records may exist.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-[10px] text-[#6B7280]">
                <span>Showing {rangeStart} to {rangeEnd} of {rowCount} records</span>
                {totalPages > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Previous page"
                      className="p-1 rounded-lg border border-[#D6E4F7] hover:bg-[#EFF6FF] disabled:opacity-40"
                      disabled={page <= 1}
                      onClick={() => {
                        setSelectedRecord(null);
                        setPage((current) => Math.max(1, current - 1));
                      }}
                    >
                      <ChevronLeft size={13} />
                    </button>
                    <span className="px-2">Page {page} of {totalPages}</span>
                    <button
                      type="button"
                      aria-label="Next page"
                      className="p-1 rounded-lg border border-[#D6E4F7] hover:bg-[#EFF6FF] disabled:opacity-40"
                      disabled={page >= totalPages}
                      onClick={() => {
                        setSelectedRecord(null);
                        setPage((current) => Math.min(totalPages, current + 1));
                      }}
                    >
                      <ChevronRight size={13} />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
