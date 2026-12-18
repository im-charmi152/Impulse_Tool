namespace ImpulseSupportTool.Models.Tbx;

/// <summary>
/// Rows read from one TBX table, in the column order the database returned.
/// </summary>
public sealed record TbxTableData(
    IReadOnlyList<string> Columns,
    IReadOnlyList<Dictionary<string, object?>> Rows,
    bool Truncated);
