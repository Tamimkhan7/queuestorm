using System.Text.Json.Serialization;

namespace QueueStorm.Api.DTOs;

public class AnalyzeRequest
{
    [JsonPropertyName("ticket_id")]
    public string TicketId { get; set; } = "";

    [JsonPropertyName("complaint")]
    public string Complaint { get; set; } = "";

    [JsonPropertyName("language")]
    public string? Language { get; set; }

    [JsonPropertyName("channel")]
    public string? Channel { get; set; }

    [JsonPropertyName("user_type")]
    public string? UserType { get; set; }

    [JsonPropertyName("campaign_context")]
    public string? CampaignContext { get; set; }

    [JsonPropertyName("transaction_history")]
    public List<TransactionEntry> TransactionHistory { get; set; } = new();
}

public class TransactionEntry
{
    [JsonPropertyName("transaction_id")]
    public string TransactionId { get; set; } = "";

    [JsonPropertyName("timestamp")]
    public string Timestamp { get; set; } = "";

    [JsonPropertyName("type")]
    public string Type { get; set; } = "";

    [JsonPropertyName("amount")]
    public decimal Amount { get; set; }

    [JsonPropertyName("counterparty")]
    public string Counterparty { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";
}