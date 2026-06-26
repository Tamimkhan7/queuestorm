using System.Text.Json.Serialization;

namespace QueueStorm.Api.DTOs;

public class AnalyzeResponse
{
    [JsonPropertyName("ticket_id")]
    public string TicketId { get; set; } = "";

    [JsonPropertyName("relevant_transaction_id")]
    public string? RelevantTransactionId { get; set; }

    [JsonPropertyName("evidence_verdict")]
    public string EvidenceVerdict { get; set; } = "";

    [JsonPropertyName("case_type")]
    public string CaseType { get; set; } = "";

    [JsonPropertyName("severity")]
    public string Severity { get; set; } = "";

    [JsonPropertyName("department")]
    public string Department { get; set; } = "";

    [JsonPropertyName("agent_summary")]
    public string AgentSummary { get; set; } = "";

    [JsonPropertyName("recommended_next_action")]
    public string RecommendedNextAction { get; set; } = "";

    [JsonPropertyName("customer_reply")]
    public string CustomerReply { get; set; } = "";

    [JsonPropertyName("human_review_required")]
    public bool HumanReviewRequired { get; set; }

    [JsonPropertyName("confidence")]
    public double Confidence { get; set; }

    [JsonPropertyName("reason_codes")]
    public List<string> ReasonCodes { get; set; } = new();
}