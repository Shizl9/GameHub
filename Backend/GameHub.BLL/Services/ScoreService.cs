using GameHub.BLL.DTOs;
using GameHub.BLL.Interfaces;
using GameHub.DAL.Entities;
using GameHub.DAL.Interfaces;

namespace GameHub.BLL.Services;

public class ScoreService : IScoreService
{
    private readonly IScoreRepository _scoreRepository;
    private readonly IPlayerRepository _playerRepository;
    private readonly IMatchRepository _matchRepository;

    public ScoreService(
        IScoreRepository scoreRepository,
        IPlayerRepository playerRepository,
        IMatchRepository matchRepository)
    {
        _scoreRepository = scoreRepository;
        _playerRepository = playerRepository;
        _matchRepository = matchRepository;
    }

    public async Task<List<ScoreDto>> GetAllAsync()
    {
        var scores = await _scoreRepository.GetAllAsync();

        return scores.Select(MapToDto).ToList();
    }

    public async Task<ScoreDto?> GetByIdAsync(int id)
    {
        var score = await _scoreRepository.GetByIdAsync(id);

        return score == null ? null : MapToDto(score);
    }

    public async Task<(ScoreDto? Score, string? Error)>
        CreateAsync(CreateScoreDto dto)
    {
        if (dto.Points < 0 || dto.Points > 1000000)
            return (null, "Invalid points.");

        var player = await _playerRepository
            .GetByIdAsync(dto.PlayerId);

        if (player == null)
            return (null, "Player not found.");

        if (!player.IsActive)
            return (null, "Player is inactive.");

        var match = await _matchRepository
            .GetByIdAsync(dto.MatchId);

        if (match == null)
            return (null, "Match not found.");

        var exists = await _scoreRepository.ExistsAsync(
            dto.PlayerId, dto.MatchId);

        if (exists)
            return (null, "Score already exists.");

        var score = new Score
        {
            PlayerId = dto.PlayerId,
            MatchId = dto.MatchId,
            Points = dto.Points,
            CreatedAt = DateTime.UtcNow
        };

        var created = await _scoreRepository
            .CreateAsync(score);

        return (MapToDto(created), null);
    }

    public async Task<List<LeaderboardDto>>
        GetLeaderboardAsync()
    {
        var players = await _scoreRepository
            .GetLeaderboardAsync();

        return players.Select((p, index) =>
            new LeaderboardDto
            {
                Rank = index + 1,
                PlayerId = p.PlayerId,
                Username = p.Username,
                TotalPoints = p.TotalPoints,
                MatchesPlayed = p.MatchesPlayed
            }).ToList();
    }

    private static ScoreDto MapToDto(Score score)
    {
        return new ScoreDto
        {
            ScoreId = score.ScoreId,
            PlayerId = score.PlayerId,
            MatchId = score.MatchId,
            Points = score.Points,
            CreatedAt = score.CreatedAt
        };
    }
}