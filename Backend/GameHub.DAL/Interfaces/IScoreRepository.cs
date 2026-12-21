using GameHub.DAL.Entities;

namespace GameHub.DAL.Interfaces;

public interface IScoreRepository
{
    Task<List<Score>> GetAllAsync();

    Task<Score?> GetByIdAsync(int id);

    Task<bool> ExistsAsync(int playerId, int matchId);

    Task<Score> CreateAsync(Score score);

    Task<List<LeaderboardRow>> GetLeaderboardAsync();
}

public record LeaderboardRow(
    int PlayerId,
    string Username,
    long TotalPoints,
    int MatchesPlayed
);