using GameHub.DAL.Data;
using GameHub.DAL.Entities;
using GameHub.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameHub.DAL.Repositories;

public class MatchRepository : IMatchRepository
{
    private readonly GameHubDbContext _context;

    public MatchRepository(GameHubDbContext context)
    {
        _context = context;
    }

    public async Task<List<Match>> GetAllAsync()
    {
        return await _context.Matches
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<Match?> GetByIdAsync(int id)
    {
        return await _context.Matches
            .AsNoTracking()
            .FirstOrDefaultAsync(m => m.MatchId == id);
    }

    public async Task<Match> CreateAsync(Match match)
    {
        await _context.Matches.AddAsync(match);

        await _context.SaveChangesAsync();

        return match;
    }
}