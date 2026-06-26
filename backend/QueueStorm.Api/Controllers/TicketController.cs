using Microsoft.AspNetCore.Mvc;
using System.Text.Json;
using QueueStorm.Api.Data;
using QueueStorm.Api.DTOs;
using QueueStorm.Api.Models;
using QueueStorm.Api.Services;

namespace QueueStorm.Api.Controllers;

[ApiController]
public class TicketController : ControllerBase
{
    private readonly ClaudeService _claude;
    private readonly AppDbContext _db;

    public TicketController(ClaudeService claude, AppDbContext db)
    {
        _claude = claude;
        _db = db;
    }

    [HttpPost("/analyze-ticket")]
    public async Task<IActionResult> Analyze([FromBody] AnalyzeRequest? req)
    {
        if (req == null)
            return BadRequest(new { error = "Invalid JSON body." });

        if (string.IsNullOrWhiteSpace(req.TicketId))
            return BadRequest(new { error = "ticket_id is required." });

        if (string.IsNullOrWhiteSpace(req.Complaint))
            return UnprocessableEntity(new { error = "complaint cannot be empty." });

        try
        {
            var response = await _claude.AnalyzeTicketAsync(req);

      
            _ = Task.Run(async () =>
            {
                try
                {
                    var log = new TicketLog
                    {
                        TicketId = req.TicketId,
                        RequestJson = JsonSerializer.Serialize(req),
                        ResponseJson = JsonSerializer.Serialize(response)
                    };
                    _db.TicketLogs.Add(log);
                    await _db.SaveChangesAsync();
                }
                catch { }
            });

            return Ok(response);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = "Internal server error. Please try again." });
        }
    }
}