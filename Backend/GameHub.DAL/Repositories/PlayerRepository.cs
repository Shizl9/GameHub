using GameHub.DAL.Data;
using GameHub.DAL.Entities;
using GameHub.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameHub.DAL.Repositories;

public class PlayerRepository : IPlayerRepository
{
    private readonly GameHubDbContext _context;

    public PlayerRepository(GameHubDbContext context)
    {
        _context = context;
    }

    public async Task<List<Player>> GetAllAsync()
    {
        return await _context.Players
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<Player?> GetByIdAsync(int id)
    {
        return await _context.Players
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.PlayerId == id);
    }

    public async Task<bool> UsernameExistsAsync(string username)
    {
        return await _context.Players
            .AnyAsync(p => p.Username == username);
    }

    public async Task<Player> CreateAsync(Player player)
    {
        await _context.Players.AddAsync(player);
        await _context.SaveChangesAsync();

        return player;
    }
}