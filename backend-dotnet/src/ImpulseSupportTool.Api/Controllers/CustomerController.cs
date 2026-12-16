using ImpulseSupportTool.Models.Customers;
using ImpulseSupportTool.Queries.Customers.GetCustomerDetails;
using ImpulseSupportTool.Util.Messaging;
using Microsoft.AspNetCore.Mvc;

namespace ImpulseSupportTool.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomerController(IDispatcher dispatcher) : ControllerBase
{
    [HttpPost("GetCustomer")]
    public async Task<IActionResult> GetCustomer(
        [FromBody] CustomerRequest request,
        CancellationToken cancellationToken)
    {
        Console.WriteLine(">>> REQUEST RECEIVED");
        Console.WriteLine($">>> Customer: '{request.CustomerNumber}'");
        Console.WriteLine($">>> CountryCode: '{request.CountryCode}'");
        Console.WriteLine($">>> CustomerBranchNbr: '{request.CustomerBranchNbr}'");
        Console.WriteLine($">>> TransactionId: '{request.TransactionId}'");
        Console.WriteLine($">>> Environment: '{request.Environment}'");
        var result = await dispatcher.Send(new GetCustomerDetailsQuery(request), cancellationToken);

        if (result == null)
        {
            return NotFound("Customer not found");
        }

        return Ok(result);
    }
}
