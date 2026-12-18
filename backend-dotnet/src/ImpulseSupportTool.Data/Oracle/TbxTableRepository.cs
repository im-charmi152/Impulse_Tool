using ImpulseSupportTool.Data.Abstractions;
using ImpulseSupportTool.Data.Config;
using ImpulseSupportTool.Models.Options;
using ImpulseSupportTool.Models.Tbx;
using Microsoft.Extensions.Options;
using Oracle.ManagedDataAccess.Client;

namespace ImpulseSupportTool.Data.Oracle;

/// <summary>
/// Read-only access to the TBX (VSAM_TBX*) tables in the Oracle ODS.
/// </summary>
public sealed class TbxTableRepository(
    OdsConnectionFactory connectionFactory,
    IOptions<TbxOptions> options) : ITbxTableRepository
{
    public async Task<TbxTableData> GetRows(
        string tableName,
        string countryColumn,
        string countryCode,
        string environment,
        CancellationToken cancellationToken)
    {
        var settings = options.Value;

        // Only the table name and column name are placed in the SQL text. Both come from the
        // allow-list in Models, never from the request. The country code and the row limit are
        // bound or constant values.
        var sql =
            $"SELECT * FROM ODS.{tableName} " +
            $"WHERE {countryColumn} = :countryCode " +
            $"FETCH FIRST {settings.MaxRows} ROWS ONLY";

        await using var connection =
            await connectionFactory.OpenConnectionAsync(environment, cancellationToken);

        await using var command = new OracleCommand(sql, connection)
        {
            BindByName = true
        };
        command.Parameters.Add(new OracleParameter("countryCode", countryCode));

        await using var reader = await command.ExecuteReaderAsync(cancellationToken);

        // Read the column names first, so they are returned even when the table has no matching rows.
        var columns = Enumerable.Range(0, reader.FieldCount)
            .Select(reader.GetName)
            .ToList();

        var rows = new List<Dictionary<string, object?>>();
        while (await reader.ReadAsync(cancellationToken))
        {
            var row = new Dictionary<string, object?>(columns.Count, StringComparer.OrdinalIgnoreCase);
            for (var i = 0; i < columns.Count; i++)
            {
                row[columns[i]] = reader.IsDBNull(i) ? null : reader.GetValue(i);
            }

            rows.Add(row);
        }

        return new TbxTableData(columns, rows, Truncated: rows.Count >= settings.MaxRows);
    }
}
