using ImpulseSupportTool.Models.Tbx;

namespace ImpulseSupportTool.Data.Abstractions;

/// <summary>
/// Port for reading rows from one allow-listed TBX table for one country.
/// </summary>
public interface ITbxTableRepository
{
    /// <param name="tableName">An allow-listed table name, already validated by the caller.</param>
    /// <param name="countryColumn">The table's country-code column, taken from the allow-list.</param>
    /// <param name="countryCode">A validated country code.</param>
    /// <param name="environment">Prod, Qa or Dev.</param>
    Task<TbxTableData> GetRows(
        string tableName,
        string countryColumn,
        string countryCode,
        string environment,
        CancellationToken cancellationToken);
}
