namespace GameHub.DAL.Entities;

public class Player
{
    public int PlayerId { get; set; }

    public string Username { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public bool IsActive { get; set; } = true;

    public ICollection<Score> Scores { get; set; } = new List<Score>();
}