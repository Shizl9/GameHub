using System;
using System.Collections.Generic;
using System.Text;

namespace GameHub.DAL.Entities;

public class Match
{
    public int MatchId { get; set; }

    public string MatchName { get; set; } = string.Empty;

    public string Status { get; set; } = "Pending";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<Score> Scores { get; set; } = new List<Score>();
}
