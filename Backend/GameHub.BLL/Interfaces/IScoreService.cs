using GameHub.BLL.DTOs;

namespace GameHub.BLL.Interfaces;

public interface IScoreService
{
    Task<List<ScoreDto>> GetAllAsync();

    Task<ScoreDto?> GetByIdAsync(int id);

    Task<(ScoreDto? Score, string? Error)> CreateAsync(
        CreateScoreDto dto);

    Task<List<LeaderboardDto>> GetLeaderboardAsync();
}