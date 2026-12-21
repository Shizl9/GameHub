using GameHub.DAL.Data;
using GameHub.DAL.Entities;
using GameHub.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameHub.DAL.Repositories;

public class ScoreRepository : IScoreRepository
{
    private readonly GameHubDbContext _context;

    public ScoreRepository(GameHubDbContext context)
    {
        _context = context;
    }

    public async Task<List<Score>> GetAllAsync()
    {
        return await _context.Scores
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<Score?> GetByIdAsync(int id)
    {
        return await _context.Scores
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.ScoreId == id);
    }

    public async Task<bool> ExistsAsync(
        int playerId, int matchId)
    {
        return await _context.Scores.AnyAsync(s =>
            s.PlayerId == playerId &&
            s.MatchId == matchId);
    }

    public async Task<Score> CreateAsync(Score score)
    {
        await _context.Scores.AddAsync(score);

        await _context.SaveChangesAsync();

        return score;
    }

    public async Task<List<LeaderboardRow>> GetLeaderboardAsync()
    {
        var results = await _context.Scores
            .AsNoTracking()
            .GroupBy(s => new
            {
                s.PlayerId,
                s.Player!.Username
            })
            .Select(g => new
            {
                g.Key.PlayerId,
                g.Key.Username,
                TotalPoints = g.Sum(s => (long)s.Points),
                MatchesPlayed = g.Count()
            })
            .OrderByDescending(s => s.TotalPoints)
            .ThenBy(s => s.PlayerId)
            .ToListAsync();

        return results.Select(s => new LeaderboardRow(
            s.PlayerId,
            s.Username,
            s.TotalPoints,
            s.MatchesPlayed
        )).ToList();
    }
}