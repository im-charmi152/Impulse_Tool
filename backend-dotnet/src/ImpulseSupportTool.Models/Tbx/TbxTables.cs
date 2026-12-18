namespace ImpulseSupportTool.Models.Tbx;

/// <summary>
/// The TBX tables the API will read, and the column that holds the country code in each one.
/// Table names are never built from user input: a request must match one of these names, and the
/// stored name and column are the only values placed in the SQL text.
/// </summary>
public static class TbxTables
{
    /// <summary>Country-code column for each table. Keys are the table names, matched ignoring case.</summary>
    private static readonly Dictionary<string, string> CountryColumns =
        new(StringComparer.OrdinalIgnoreCase)
        {
            ["VSAM_TBXACOP"] = "COMPANY_CODE",
            ["VSAM_TBXAINV"] = "TB_AINV_COMPANY_CODE",
            ["VSAM_TBXBANK"] = "COMPANY_CODE",
            ["VSAM_TBXBANK2"] = "CO_CODE",
            ["VSAM_TBXBNKCD"] = "COMPANY_CODE",
            ["VSAM_TBXBRAN"] = "TB_BRN_COMPANY_CODE",
            ["VSAM_TBXBRN3"] = "TB_BRN3_COMPANY_CODE",
            ["VSAM_TBXBRNLA"] = "COMPANY_CD",
            ["VSAM_TBXBRSEQ"] = "TB_BS_COMPANY_CODE",
            ["VSAM_TBXCAR2"] = "CAR2_CO",
            ["VSAM_TBXCAR3"] = "CAR3_CO",
            ["VSAM_TBXCARR"] = "TB_CARR_CO",
            ["VSAM_TBXCMNT"] = "TB_CMNT_CO_CODE",
            ["VSAM_TBXCNTRY"] = "TB_CNTRY_CO",
            ["VSAM_TBXCNTY2"] = "CO",
            ["VSAM_TBXCOND"] = "DUTY_CO",
            ["VSAM_TBXCONR"] = "TB_CURR_CO",
            ["VSAM_TBXCONT"] = "TAX_CO",
            ["VSAM_TBXCORP"] = "TB_CPO_COMPANY_CODE",
            ["VSAM_TBXCORP2"] = "TB_CPO2_COMPANY_CODE",
            ["VSAM_TBXCORP3"] = "TB_CPO3_COMPANY_CODE",
            ["VSAM_TBXCORP4"] = "COMPANY_CODE",
            ["VSAM_TBXCORP5"] = "TB_CPO5_COMPANY_CODE",
            ["VSAM_TBXCORP6"] = "TB_CPO6_COMPANY_CODE",
            ["VSAM_TBXCORP7"] = "COMPANY_CODE",
            ["VSAM_TBXCRMGR"] = "TB_CRMGR_CO",
            ["VSAM_TBXCRMGR_SB"] = "COMPANY",
            ["VSAM_TBXCSW"] = "TB_CSW_COMPANY_CODE",
            ["VSAM_TBXDPAS"] = "DPAS_CO",
            ["VSAM_TBXENISH"] = "TB_ENISH_COMPANY_CODE",
            ["VSAM_TBXEURO"] = "TB_EURO_COMPANY_CODE",
            ["VSAM_TBXFOB"] = "COMPANY",
            ["VSAM_TBXFPRM"] = "TB_PRM_COMPANY",
            ["VSAM_TBXHDAY"] = "HDAY_COMPANY_CODE",
            ["VSAM_TBXHOLD"] = "TB_HLD_COMPANY",
            ["VSAM_TBXHOW"] = "COMPANY",
            ["VSAM_TBXINLN"] = "CO_CODE",
            ["VSAM_TBXLOBV"] = "LOBV_CO",
            ["VSAM_TBXMAFC"] = "MAIF_CO",
            ["VSAM_TBXMAFC2"] = "MAFC2_CO",
            ["VSAM_TBXMANC"] = "MANIF_CO",
            ["VSAM_TBXMCHG"] = "TB_MCHG_CO_CODE",
            ["VSAM_TBXMMGR"] = "MGR_COMPANY_CODE",
            ["VSAM_TBXMNFRT"] = "BUS_REGN_CD",
            ["VSAM_TBXOLM"] = "CO_CODE",
            ["VSAM_TBXOREAS"] = "TB_OREAS_COMPANY",
            ["VSAM_TBXPGID"] = "PGID_CO",
            ["VSAM_TBXPRG"] = "PROGRAM_CO",
            ["VSAM_TBXSFASN"] = "TB_ASN_COMPANY",
            ["VSAM_TBXSFPRM"] = "TB_PRM_COMPANY",
            ["VSAM_TBXSFSPD"] = "TB_SPEED_COMPANY",
            ["VSAM_TBXSFTTL"] = "TB_TRUCK_TOLL_COMPANY",
            ["VSAM_TBXSFWHA"] = "TB_WHA_COMPANY",
            ["VSAM_TBXSLCSF"] = "TB_SLCSF_CO",
            ["VSAM_TBXSLMGR"] = "TB_SLMGR_CO",
            ["VSAM_TBXSLMGR_BI"] = "COMPANY",
            ["VSAM_TBXSLMGR_SB"] = "COMPANY",
            ["VSAM_TBXTERMS"] = "TB_TERMS_CO",
            ["VSAM_TBXVALUE"] = "TB_CO_VAL_COMPANY_CODE",
            ["VSAM_TBXVDULF"] = "VDULF_CO",
            ["VSAM_TBXVIA"] = "COMPANY",
            ["VSAM_TBXVNDEU"] = "TB_VNDEU_REGION_CODE",
            ["VSAM_TBXVNDOF"] = "COMPANY_CODE",
            ["VSAM_TBXWMSBR"] = "TB_WMSBR_COMPANY_CODE",
            ["VSAM_TBXCTI"] = "TB_CTI_COMPANY_CODE",
            ["VSAM_TBXCTI_SB"] = "TB_CTI_COMPANY_CODE",
            ["VSAM_TBXVALUE_SB"] = "COMPANY_CODE",
            ["VSAM_TBXCORP_CO_CODE_REF"] = "COMPANY",
        };

    /// <summary>Every table the API accepts.</summary>
    public static readonly IReadOnlyList<string> Names = CountryColumns.Keys.ToList();

    private static readonly Dictionary<string, string> ByName =
        Names.ToDictionary(name => name, StringComparer.OrdinalIgnoreCase);

    /// <summary>
    /// Returns the allow-listed spelling of <paramref name="tableName"/>, or null when the table is not allowed.
    /// </summary>
    public static string? Find(string? tableName)
    {
        if (string.IsNullOrWhiteSpace(tableName))
        {
            return null;
        }

        return ByName.TryGetValue(tableName.Trim(), out var canonical) ? canonical : null;
    }

    /// <summary>
    /// Returns the country-code column for an allow-listed table, or null when none is configured.
    /// </summary>
    public static string? CountryColumnFor(string canonicalTableName)
        => CountryColumns.TryGetValue(canonicalTableName, out var column) ? column : null;
}
