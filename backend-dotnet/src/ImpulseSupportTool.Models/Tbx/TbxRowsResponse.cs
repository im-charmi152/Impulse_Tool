/// <summary>
/// Response of <c>POST /api/tbx/rows</c>. <c>Columns</c> lists every column, including when there are
/// no rows. Each row is keyed by column name. <c>Truncated</c> is true when the row limit was reached,
/// so more rows may exist.
/// </summary>
public sealed record TbxRowsResponse(
    string TableName,
    string CountryCode,
    string Environment,
    IReadOnlyList<string> Columns,
    int RowCount,
    bool Truncated,
    IReadOnlyList<Dictionary<string, object?>> Rows);