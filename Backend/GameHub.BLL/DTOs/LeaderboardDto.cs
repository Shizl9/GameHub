namespace GameHub.BLL.DTOs;

public class LeaderboardDto
{
    public int Rank { get; set; }

    public int PlayerId { get; set; }

    public string Username { get; set; } = string.Empty;

    public long TotalPoints { get; set; }

    public int MatchesPlayed { get; set; }
}