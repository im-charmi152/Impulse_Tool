// Customer table columns, grouped by tab and then by section.
//
// Every key is an exact column name from the customer table. Keys are never
// renamed here: when the backend returns a record, the same key is read from it.
// Each column appears once. To move a column to another tab or section, edit
// its entry in this file.

// Builds ["SALES_OPS_1", ..., "SALES_OPS_25"].
const seq = (prefix, count) =>
  Array.from({ length: count }, (_, index) => `${prefix}${index + 1}`);

export const COLUMN_GROUPS = {
  general: [
    {
      title: "Identity",
      keys: ["COMPANY", "BR_NBR", "CUST_NBR", "NAME", "STATUS_CUST", "SORT_CODE", "SEC_DOC_CODE", "EIN", "SMB_FLG", "ENDUSER_FLAG"],
    },
    {
      title: "Classification",
      keys: ["CUST_TYPE", "BUSINESS_TYPE", "BUSINESS_TYPE_OLD", "BIG_ACCOUNT"],
    },
    {
      title: "Hierarchy",
      keys: ["PARENT_BR_NBR", "PARENT_CUST_NBR", "MSTR_BR_NBR", "MSTR_CUST_NBR", "PXLMST_BR_NBR", "PXLMST_CUST_NBR", "NBR_OF_DEPENDENTS", "RMA_ROLLUP_BR", "RMA_ROLLUP_NBR"],
    },
    {
      title: "Preferences",
      keys: ["CURR", "CURRENCY_CODE", "PREV_CURRENCY_CODE", "CURRENCY_DATE_UPDATE", "ACTIVE_CURRCHG_REQ_SW", "LANGUAGE_CODE", "USE_CONFIG_CENTER"],
    },
    {
      title: "Flags & Alerts",
      keys: ["NOTES_SW", "COLOR_ALERT", "COLOR_OVERRIDE_EXP_DATE", "IMAGINE_FLAG", "IMAGINE_ENROLL_DATE", "VIP_FLAG", "VIP_SIGNUP_DATE", "ADDR_CHG_SW"],
    },
    {
      title: "Account Managers",
      keys: ["ACCTMGR_CMD_NMA", "ACCTMGR_BDM", "ACCTMGR_HP", "ACCTMGR_SUN", "ACCTMGR_GOVT", "ACCTMGR_TID", "GOVT_BDM_REPS"],
    },
    {
      title: "Record Info",
      keys: ["DATE_CREATED", "DATE_LAST_CHANGE", "PD_DATE_LAST_CHANGE", "PD_OPID"],
    },
  ],

  credit: [
    {
      title: "Credit Limits",
      keys: ["CR_LIMIT", "CR_CODE", "CR_ORDER_TOTAL", "TIMES_OVER_LIMIT", "CREDIT_INSURANCE_NBR", "CREDIT_CARD_FEE"],
    },
    {
      title: "Highest Credit",
      keys: ["HI_CR_AMT", "HI_CR_DATE", "HI_CR_AMT_PREV_YEAR", "HI_CR_DATE_PREV_YEAR", "LAST_CREDIT_DATE_UPDATE", "NEXT_CREDIT_UPDATE", "CRED_MATRIX_FLAG", "CRED_MATRIX_DATE"],
    },
    {
      title: "Credit Rating (D&B)",
      keys: ["DB_RATING", "DB_NBR", "DB_DATE"],
    },
    {
      title: "Aging",
      keys: [...seq("AGE_", 6), "AGE_TYPE"],
    },
    {
      title: "Balances",
      keys: ["LAST_STMT_BAL", "LAST_STMT_DATE", "AVG_DAILY_BALANCE", "AVG_NBR_DAYS_PAY", "DISPUTED_AMT", "POSTDATED_CHECK_TOTAL", "NEGATIVE_ITEM_TOTAL", "OVC_CHARGE"],
    },
    {
      title: "Payments",
      keys: ["LAST_PYMT_DATE", "TODAYS_CASH", "MTD_PAYMENTS", "YTD_PAY_NBR", "YTD_PAY_AMOUNT", "YTD_DISC_TAKEN", "APPLY_SW", "AP_CHECK_SW", "DRAFTS_IP"],
    },
    {
      title: "Risk & Collections",
      keys: ["AR_RISK_CLASS", "AR_DAILY_RISK_CLASS", "AR_DAILY_RISK_DATE", "AR_PSTDUE_RISK_CLASS", "AR_DAILY_PSTDUE_RISK_CLASS", "CREDIT_CUST_GROUP", "CREDIT_RPT_GROUP", "CR_LETTER_CODE", "LAST_CR_LET_DATE", "DUN_CODE", "DUN_LETTER_NUMBER", "LAST_DUN_DATE", "DUN_T_COUNT"],
    },
    {
      title: "Terms & Charges",
      keys: ["TERMS_CHARGE_SW", "TERMS_CHRG_AMT_PCT", "TERMS_CHRG_DAYS", "SVC_CHARGE_CODE", "SVC_CHARGE_PCT", "NO_CHARGE_INTEREST", "CUST_TAX_TYPE"],
    },
    {
      title: "Invoicing & Statements",
      keys: ["SUMM_INVOICE_CODE", "STMT_PRINT_CODE", "SI_DETAIL_SW", "SI_SUMM_REC_SW", "SI_ACCT_DIST_SW", "CUST_INVOICE_FLAG", "AUTOCRDB_PRINT_SW", "AUTO_CREDIT_MEMO", "INVOICE_SER_NBR_SW", "FULFILLMENT_INVOICE_SW", "SEND_INVOICE_MANUAL_SW", "SPLIT_BILLING_SW", "GENERATE_CM_CYCLE_SW"],
    },
  ],

  pricing: [
    {
      title: "Pricing",
      keys: ["CONFIG_PRICING", "PRICE_CODE", "PRICE_UPDATE", "PRICE_PROTECTION_SW", "DISCOUNT_LEVEL", "DISCOUNT_SW", "DISC_OVERRIDE_PCT", "CURR_DISCOUNTS", "PREV_DISCOUNTS", "NO_SKU_PCT_OVERRIDE", "WPRC_MOD_SW", "SB_PRICE_SW", "OVERGOOD_PRICE_SW", "OVERGOOD_PCT", "PXLMST_SPECIAL_PRICING_SW", "PXLMST_DATE", "VEND_LEVEL_PRICE_DATE", "INGRAM_OVR_ITM_PRICE_CD", "NO_PRICE_OVRD_SW", "NO_NEGOTIATION_OVRD_SW", "VENDOR_AGP_PCT_OVRD_SW"],
    },
    {
      title: "Charges & Fees",
      keys: ["RENTAL_CHG_SW", "DEFAULT_RENT_RATE", "DELIVERY_CHG_SW", "DEFAULT_DEL_RATE", "FULFILLMENT_CHARGE_SW", "FULFILLMENT_AMT_PCT", "MIN_ORDER_CHRG_SW", "MIN_ORDER_CHRG_AMT_PCT", "EXT_FEE_PCT", "NEGOTIATE_FEE_AMT"],
    },
    {
      title: "Programs",
      keys: ["COOP_FLAG", "COOP_START_DATE", "COOP_END_DATE", "PROMOTIONAL_SW", "INSTANT_REBATE_SW", "SMARTVAR_CODE", "SMARTVAR_EXP_DATE", "TS_PACKAGE_EXP_DATE", "TS_PACKAGE_CALLS", "SMARTVAR_FREE_CALLS", "SMARTVAR_TOTAL_CALLS", "CREDIT_PROGRAM", "CREDIT_PROGRAM_STATUS", "CREDIT_PROGRAM_DATE_CHG", "FFS_PROGRAM", "FFS_PROGRAM_STATUS", "FFS_PROGRAM_DATE_CHG", "PP_NOTIFY_FLAG", "PP_COST_PRICE_FLAG", "PP_CUST_LOOKBACK_DAYS", "PP_CRDT_LEVEL_FLAG", "PP_REPRICE_FLAG", "CONS_MAX_DAYS", "CPA_MAX_DAYS", "LAP_MAX_DAYS", "GENERAL_MAX_DAYS", "EXT_MAX_DAYS", "CPA_FLG", "ACOP_GROUP", "ACOP_RESTRICT_IND", "CUSMSC_ACOP_SEG_COUNT", "ALLIANCE_SW", "INGRAM_PARTS_ON_IARC_SW", "CFG_ASSET_TAGS", "PROGRAM_TYPE1", "PROGRAM_TYPE2", "ASSET_TAG_METHOD", "FFR_CODE"],
    },
    {
      title: "Order Rules",
      keys: ["OPEN_ORDERS", "MIN_ORDER_LIMIT", "WAIVE_MIN_ORD_SW", "ORDER_HOLD_PCT", "ORDER_HOLD_DAYS", "INVENTORY_HOLD_SW", "RESALE_HOLD_FLG", "PLACE_ORDERS_SLS_HLD", "BKORDER_COMPARE_TYPE", "BKORDER_MAIL_DAYS", "AUTO_OBSOLETE_SW", "MULT_BR_AUTO_ALLOC_SW", "SCRATCH_PAD_ITEMS_SW", "REQ_SERIALIZE_SW", "REQ_STORE_NBR_SW", "CM_BY_STORE_NBR_SW", "CUST_REQ_SN_SW", "CUST_NO_RTC_SW", "ALLOW_BR_XFER_FLAG", "REFER_DIRECT_OVRIDE_SW", "RESERVE_INVENTORY_SW", "USE_ALPHA_ORD_SW", "ECOM_RESERVE_FLAG", "MULTIPLE_TICKET_IND", "CU_895_ON_2ND_ORDER_SW", "CU_895_ON_2ND_ORDER_AMT", "MNFRT_BY_OE_METH_IND", "TE_NUMBER_OF_DAYS", "DM_NUMBER_OF_DAYS", "WS_NUMBER_OF_DAYS", "DF_NUMBER_OF_DAYS", "SB_NUMBER_OF_DAYS"],
    },
    {
      title: "Returns & Stock",
      keys: ["RETURNS_BR", "RETURN_UNITS_PCT", "RETURN_VALUE_PCT", "RETURN_ALLIANCE_UNITS_PCT", "RETURN_ALLIANCE_VALUE_PCT", "RETURN_ORDER_VALUE", "RETURN_RMA_VALUE", "DAYS_RMA_TO_REMAIN_OPEN", "END_USER_RETURNS_SW", "END_USER_RMA_CODE", "END_USER_RETURNS_BRN", "STOCK_BALANCE_PCT", "STOCK_BAL_PCT", "DEFECTIVE_PCT", "TECH_ERROR_PCT", "WRONG_SALE_PCT", "DAMAGED_PCT"],
    },
  ],

  edi: [
    {
      title: "EDI Setup",
      keys: ["EDI_CO", "EPG_FLAG", "EDI_ORD_TIME_ALLOWED", "IM_ONLINE_SW", "INTERNET_SW", "NOTIFICATION", "OPEN_PC_FILE_NAME", "RESELLER_IN_TRANSIT_FLAG", "TAG_SB_PURCH_HISTORY"],
    },
    {
      title: "Integration Flags",
      keys: ["IS_HP1", "IS_HP2", "IS_SUN", "IS_TID", "IE_MTCH", "BTC_FLG", "ISG_FLG", "LINK_RMA_DMS_IND", "CU_3RD_PARTY_EDIT_SW", "SUPPRESS_INGRAM_SKU"],
    },
    {
      title: "Web & Sync",
      keys: ["WEB_DAYS_DELETE", "WEB_DAYS_DELETE_N", "D_RCD", "Q_RCD", "U_RCD", "ODS_LST_UPD_TS", "TECH_PSWD", "TECH_PSWD_DATE", "TECH_PROBATION_FLAG"],
    },
    {
      title: "Documents & Printing",
      keys: ["PRINT_RESELLER_SKU", "TRANSPOSE_RSLER_IM_SKU", "PRINT_SUGGESTED_RETAIL", "PRINT_SINGLE_PRICE", "PRINT_CREDIT_MEMO", "PRINT_ALL_FEES", "PRINT_RSL_LOGO_NON_FUL", "PRINT_WATERMARK_NON_FUL", "PRINT_VENDOR_LOGO", "PRINT_RSL_LOGO_FULFIL", "PRINT_SUGGESTED_RTL_FUL", "PRINT_WATERMARK_FULFIL", "PRINT_DBA_FULFIL", "PRINT_RESELLER_SHIP_FR", "PRINT_STATIC_MSG", "PRINT_PD_TERMS_SW", "AUTO_PRINT_BO_SW", "CAPS_ORDER_PRINT_SW", "PO_BARCODE_IND", "EXTRA_COPIES_CNT"],
    },
  ],

  sales: [
    {
      title: "Sales Ops Codes",
      keys: seq("SALES_OPS_", 25),
    },
    {
      title: "Sales Flags & Campaigns",
      keys: [...seq("SALES_FLAG_", 4), "SLS_MGR_CODE", "LEAD_SOURCE", "MRKTNG_PROG", "CAMPAIGN", "CAMPAIGN_CNT", "OTHER_LOOKUP"],
    },
    {
      title: "Agency & Partners",
      keys: ["AGENCY_FLAG", "AGENCY_REPORTS", "AGENCY_TYPE", "RESELLER_VENDOR"],
    },
    {
      title: "Business Profile",
      keys: ["MAJ_ACCTS", "PROFITABILITY_FACTOR", "T1_FRANCHISE", "T1_OWNERSHIP", "T2_BUS_TYPE", "T2_NBR_STORES", "T3_SALES_VOL", "T3_CPU_TYPE", "T4_STAFF_SIZE", "T4_TPD"],
    },
  ],

  address: [
    {
      title: "Contact",
      keys: ["ANI_CTRY1", "ANI_PHONE1", "ANI_CTRY2", "ANI_PHONE2", "ANI_MISC", "FAX_NBR"],
    },
    {
      title: "Address Settings",
      keys: ["ADDR_CHG_SW"],
    },
  ],

  shipping: [
    {
      title: "Shipping",
      keys: ["DELIVERY_MODE", "DELIVERY_RESTRICTION", "FULFILLMENT_SW", "BATCH_SHIP_SW", "SHIP_COMPLETE_FLAG", "EXPORT_FULFILLMENT_SW", "UPS_AOD_SW", "IM_PAYS_GRND_SW", "MAX_TRANSIT_DAYS", "RET_ADDR_OVERRIDE_FLAG", "AGENCY_SHIP_FROM", "AGENCY_CARRIER"],
    },
    {
      title: "Freight & Handling",
      keys: ["FRT_LIMIT_AMT", "FRT_REVENUE_AMT", "FRT_BKORDER_CHARGE", "DIRECT_SHIP_AMT", "WAIVE_ALT_FRT_CHRG", "WAIVE_ALT_HAN_CHRG"],
    },
  ],
};
