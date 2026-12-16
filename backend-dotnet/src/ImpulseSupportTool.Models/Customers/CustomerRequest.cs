namespace ImpulseSupportTool.Models.Customers

{
    public class CustomerRequest
    {
        
        public string? CountryCode { get; set; }
        public string? Environment { get; set; }
        public string? CustomerBranchNbr { get; set; }
        public string? CustomerNumber { get; set; }
        public string? TransactionId { get; set; }
    }
}
