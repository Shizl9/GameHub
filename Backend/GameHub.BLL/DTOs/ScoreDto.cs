namespace GameHub.BLL.DTOs;

public class ScoreDto
{
    public int ScoreId { get; set; }

    public int PlayerId { get; set; }

    public int MatchId { get; set; }

    public int Points { get; set; }

    public DateTime CreatedAt { get; set; }
}