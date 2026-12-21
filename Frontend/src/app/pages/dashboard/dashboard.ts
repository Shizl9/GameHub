import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { LeaderboardEntry } from '../../core/models/leaderboard.model';
import { Match } from '../../core/models/match.model';
import { Player } from '../../core/models/player.model';
import { Score } from '../../core/models/score.model';
import { MatchService } from '../../core/services/match.service';
import { PlayerService } from '../../core/services/player.service';
import { ScoreService } from '../../core/services/score.service';
import { extractApiErrorMessage } from '../../core/utils/api-error.util';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, DatePipe, DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  private readonly playerService = inject(PlayerService);
  private readonly matchService = inject(MatchService);
  private readonly scoreService = inject(ScoreService);

  protected readonly players = signal<Player[]>([]);
  protected readonly matches = signal<Match[]>([]);
  protected readonly scores = signal<Score[]>([]);
  protected readonly leaderboard = signal<LeaderboardEntry[]>([]);

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly lastRefreshed = signal<Date | null>(null);

  protected readonly totalPlayers = computed(() => this.players().length);
  protected readonly activePlayers = computed(
    () => this.players().filter((player) => player.isActive).length
  );
  protected readonly totalMatches = computed(() => this.matches().length);
  protected readonly totalScores = computed(() => this.scores().length);
  protected readonly totalPoints = computed(() =>
    this.scores().reduce((sum, score) => sum + score.points, 0)
  );

  protected readonly topLeaders = computed(() =>
    [...this.leaderboard()].sort((a, b) => a.rank - b.rank).slice(0, 3)
  );

  protected readonly recentMatches = computed(() =>
    [...this.matches()]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
  );

  ngOnInit(): void {
    this.loadOverview();
  }

  protected loadOverview(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    forkJoin({
      players: this.playerService.getPlayers(),
      matches: this.matchService.getMatches(),
      scores: this.scoreService.getScores(),
      leaderboard: this.scoreService.getLeaderboard(),
    }).subscribe({
      next: ({ players, matches, scores, leaderboard }) => {
        this.players.set(players);
        this.matches.set(matches);
        this.scores.set(scores);
        this.leaderboard.set(leaderboard);
        this.lastRefreshed.set(new Date());
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.errorMessage.set(
          extractApiErrorMessage(err, 'Failed to load dashboard overview from the API.')
        );
        this.loading.set(false);
      },
    });
  }

  protected leaderProgress(points: number): number {
    const max = this.topLeaders()[0]?.totalPoints ?? 0;
    return max > 0 ? Math.max(0, Math.min(100, points / max * 100)) : 0;
  }

  protected getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'active':
        return 'status-badge status-active';
      case 'completed':
        return 'status-badge status-completed';
      case 'pending':
      default:
        return 'status-badge status-pending';
    }
  }
}
