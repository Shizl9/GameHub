using GameHub.DAL.Entities;

namespace GameHub.DAL.Interfaces;

public interface IMatchRepository
{
    Task<List<Match>> GetAllAsync();

    Task<Match?> GetByIdAsync(int id);

    Task<Match> CreateAsync(Match match);
}