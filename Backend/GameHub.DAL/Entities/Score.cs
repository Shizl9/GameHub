using System;
using System.Collections.Generic;
using System.Text;

namespace GameHub.DAL.Entities;

public class Score
{
    public int ScoreId { get; set; }

    public int PlayerId { get; set; }

    public int MatchId { get; set; }

    public int Points { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Player Player { get; set; } = null!;

    public Match Match { get; set; } = null!;
}