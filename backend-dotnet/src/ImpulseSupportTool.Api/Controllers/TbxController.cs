using ImpulseSupportTool.Api.Extensions;
using ImpulseSupportTool.Models.Tbx;
using ImpulseSupportTool.Queries.Tbx;
using ImpulseSupportTool.Util.Messaging;
using Microsoft.AspNetCore.Mvc;

namespace ImpulseSupportTool.Api.Controllers
{
    [Route("api/tbx")]
    [ApiController]
    public class TbxController(IDispatcher dispatcher) : ControllerBase
    {
        [HttpPost("rows")]
        public async Task<IActionResult> GetRows(
            [FromBody] TbxRowsRequest request,
            CancellationToken cancellationToken)
            => (await dispatcher.Send(
                    new GetTbxTableRowsQuery(request.TableName, request.CountryCode, request.Environment),
                    cancellationToken))
                .ToActionResult(this);
    }
}