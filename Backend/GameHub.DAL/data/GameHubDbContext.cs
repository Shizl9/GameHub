using GameHub.DAL.Entities;
using Microsoft.EntityFrameworkCore;

namespace GameHub.DAL.Data;

public class GameHubDbContext : DbContext
{
    public GameHubDbContext(
        DbContextOptions<GameHubDbContext> options)
        : base(options)
    {
    }

    public DbSet<Player> Players { get; set; }

    public DbSet<Match> Matches { get; set; }

    public DbSet<Score> Scores { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Player Configuration
        modelBuilder.Entity<Player>(entity =>
        {
            entity.HasKey(p => p.PlayerId);

            entity.Property(p => p.Username)
                .IsRequired()
                .HasMaxLength(50);

            entity.HasIndex(p => p.Username)
                .IsUnique();

            entity.Property(p => p.IsActive)
                .HasDefaultValue(true);
        });

        // Match Configuration
        modelBuilder.Entity<Match>(entity =>
        {
            entity.HasKey(m => m.MatchId);

            entity.Property(m => m.MatchName)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(m => m.Status)
                .IsRequired()
                .HasMaxLength(20);
        });

        // Score Configuration
        modelBuilder.Entity<Score>(entity =>
        {
            entity.HasKey(s => s.ScoreId);

            entity.HasIndex(s => new
            {
                s.PlayerId,
                s.MatchId
            }).IsUnique();

            entity.HasOne(s => s.Player)
                .WithMany(p => p.Scores)
                .HasForeignKey(s => s.PlayerId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(s => s.Match)
                .WithMany(m => m.Scores)
                .HasForeignKey(s => s.MatchId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}