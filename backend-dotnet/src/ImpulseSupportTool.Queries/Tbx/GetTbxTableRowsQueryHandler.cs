using System.Text.RegularExpressions;
using ImpulseSupportTool.Data.Abstractions;
using ImpulseSupportTool.Models.Tbx;
using ImpulseSupportTool.Util.Messaging;
using ImpulseSupportTool.Util.Results;

namespace ImpulseSupportTool.Queries.Tbx;

/// <summary>
/// Resolver for <see cref="GetTbxTableRowsQuery"/>. It checks the request, looks up the table's
/// country column, reads the rows through <see cref="ITbxTableRepository"/>, and returns them
/// as an <see cref="ApiResult"/>.
/// </summary>
public sealed class GetTbxTableRowsQueryHandler(ITbxTableRepository repository)
    : IQueryHandler<GetTbxTableRowsQuery, ApiResult>
{
    private static readonly Regex CountryCodePattern = new("^[A-Z0-9]{2,3}$", RegexOptions.Compiled);

    private static readonly string[] Environments = ["Prod", "Qa", "Dev"];

    public async Task<ApiResult> Handle(GetTbxTableRowsQuery query, CancellationToken cancellationToken)
    {
        var tableName = TbxTables.Find(query.TableName);
        if (tableName is null)
        {
            return ApiResult.Problem(400, new
            {
                message = "Unknown TBX table. Choose one of the allowed table names."
            });
        }

        var countryColumn = TbxTables.CountryColumnFor(tableName);
        if (countryColumn is null)
        {
            return ApiResult.Problem(400, new
            {
                message = "This TBX table has no country column configured yet."
            });
        }

        var countryCode = (query.CountryCode ?? "").Trim().ToUpperInvariant();
        if (!CountryCodePattern.IsMatch(countryCode))
        {
            return ApiResult.Problem(400, new
            {
                message = "Country code must be 2 or 3 letters or digits."
            });
        }

        var environment = string.IsNullOrWhiteSpace(query.Environment) ? "Prod" : query.Environment.Trim();
        var matchedEnvironment = Array.Find(Environments, e => string.Equals(e, environment, StringComparison.OrdinalIgnoreCase));
        if (matchedEnvironment is null)
        {
            return ApiResult.Problem(400, new
            {
                message = "Environment must be Prod, Qa, or Dev."
            });
        }

        var data = await repository.GetRows(tableName, countryColumn, countryCode, matchedEnvironment, cancellationToken);

        return ApiResult.Ok(new TbxRowsResponse(
            tableName,
            countryCode,
            matchedEnvironment,
            data.Columns,
            data.Rows.Count,
            data.Truncated,
            data.Rows));
    }
}
