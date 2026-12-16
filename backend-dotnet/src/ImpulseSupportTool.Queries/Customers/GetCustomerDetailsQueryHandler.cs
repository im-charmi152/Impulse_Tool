using ImpulseSupportTool.Util.Messaging;
using ImpulseSupportTool.Data.Abstractions;
using ImpulseSupportTool.Models.Customers;

namespace ImpulseSupportTool.Queries.Customers.GetCustomerDetails;

public sealed class GetCustomerDetailsQueryHandler(ICustomerRepository customerRepository)
    : IQueryHandler<GetCustomerDetailsQuery, CustomerResponse?>
{
    public async Task<CustomerResponse?> Handle(GetCustomerDetailsQuery query, CancellationToken cancellationToken)
        => await customerRepository.GetCustomer(query.Request);
}
