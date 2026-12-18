using ImpulseSupportTool.Util.Messaging;
using ImpulseSupportTool.Util.Results;

namespace ImpulseSupportTool.Queries.Tbx;

/// <summary>
/// Query: read the rows of one TBX table for one country.
/// </summary>
public sealed record GetTbxTableRowsQuery(string TableName, string CountryCode, string? Environment)
    : IQuery<ApiResult>;
