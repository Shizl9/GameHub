using GameHub.DAL.Entities;

namespace GameHub.DAL.Interfaces;

public interface IPlayerRepository
{
    Task<List<Player>> GetAllAsync();

    Task<Player?> GetByIdAsync(int id);

    Task<bool> UsernameExistsAsync(string username);

    Task<Player> CreateAsync(Player player);
}