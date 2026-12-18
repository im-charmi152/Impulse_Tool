namespace ImpulseSupportTool.Models.Tbx;

/// <summary>
/// Body of <c>POST /api/tbx/rows</c>, sent by the front end.
/// </summary>
public sealed class TbxRowsRequest
{
    public string TableName { get; set; } = "";

    public string CountryCode { get; set; } = "";

    /// <summary>Prod, Qa or Dev. Defaults to Prod when omitted.</summary>
    public string? Environment { get; set; }
}