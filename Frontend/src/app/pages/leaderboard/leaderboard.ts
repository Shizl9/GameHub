import { DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LeaderboardEntry } from '../../core/models/leaderboard.model';
import { ScoreService } from '../../core/services/score.service';
import { extractApiErrorMessage } from '../../core/utils/api-error.util';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css',
})
export class LeaderboardComponent implements OnInit {
  private readonly scoreService = inject(ScoreService);

  protected readonly entries = signal<LeaderboardEntry[]>([]);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly sortedEntries = computed(() =>
    [...this.entries()].sort((a, b) => a.rank - b.rank)
  );

  protected readonly topThree = computed(() => this.sortedEntries().slice(0, 3));

  ngOnInit(): void {
    this.loadLeaderboard();
  }

  protected loadLeaderboard(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.scoreService.getLeaderboard().subscribe({
      next: (entries) => {
        this.entries.set(entries);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.errorMessage.set(
          extractApiErrorMessage(err, 'Failed to load leaderboard rankings from the API.')
        );
        this.loading.set(false);
      },
    });
  }

  protected getPodiumClass(rank: number): string {
    switch (rank) {
      case 1:
        return 'podium-card podium-first';
      case 2:
        return 'podium-card podium-second';
      case 3:
        return 'podium-card podium-third';
      default:
        return 'podium-card';
    }
  }

  protected getRankLabel(rank: number): string {
    switch (rank) {
      case 1:
        return '1st Place';
      case 2:
        return '2nd Place';
      case 3:
        return '3rd Place';
      default:
        return `Rank #${rank}`;
    }
  }
}
