using ImpulseSupportTool.Util.Messaging;
using ImpulseSupportTool.Models.Customers;

namespace ImpulseSupportTool.Queries.Customers.GetCustomerDetails;

/// <summary>
/// Query: load the full details of one customer.
/// </summary>
public sealed record GetCustomerDetailsQuery(CustomerRequest Request) : IQuery<CustomerResponse?>;
