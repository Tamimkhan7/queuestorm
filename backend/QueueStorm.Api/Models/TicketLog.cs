namespace QueueStorm.Api.Models;

public class TicketLog
{
    public int Id { get; set; }
    public string TicketId { get; set; } = "";
    public string RequestJson { get; set; } = "";
    public string ResponseJson { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}