namespace GameHub.BLL.DTOs;

public class MatchDto
{
    public int MatchId { get; set; }

    public string MatchName { get; set; } = string.Empty;

    public string Status { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }
}