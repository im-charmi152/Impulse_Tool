namespace ImpulseSupportTool.Models.Options;

/// <summary>
/// Settings for the TBX table viewer, bound from the "Tbx" section of appsettings.json.
/// The country-code column for each table is in <c>TbxTables</c>, not here.
/// </summary>
public sealed class TbxOptions
{
    /// <summary>Upper limit on rows returned per request, so one call cannot pull a whole table.</summary>
    public int MaxRows { get; set; } = 500;
}
