using ImpulseSupportTool.Models.Customers;

namespace ImpulseSupportTool.Data.Abstractions;

/// <summary>
/// Port for reading customer data from the order-management source (Oracle/ODBC).
/// </summary>
public interface ICustomerRepository
{
    Task<CustomerResponse> GetCustomer(CustomerRequest request);
}
