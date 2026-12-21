import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Match } from '../../core/models/match.model';
import { Player } from '../../core/models/player.model';
import { Score } from '../../core/models/score.model';
import { MatchService } from '../../core/services/match.service';
import { PlayerService } from '../../core/services/player.service';
import { ScoreService } from '../../core/services/score.service';
import { extractApiErrorMessage } from '../../core/utils/api-error.util';

function positiveIdValidator(control: AbstractControl): ValidationErrors | null {
  const num = Number(control.value);
  if (control.value === '' || control.value === null || control.value === undefined) {
    return { required: true };
  }
  if (!Number.isInteger(num) || num <= 0) {
    return { invalidId: true };
  }
  return null;
}

function pointsValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = control.value;
    if (raw === null || raw === undefined || String(raw).trim() === '') {
      return { required: true };
    }
    const text = String(raw).trim();
    if (!/^\d+$/.test(text)) {
      return { integer: true };
    }
    const num = Number(text);
    if (!Number.isInteger(num) || num < min) {
      return { min: { min, actual: num } };
    }
    if (num > max) {
      return { max: { max, actual: num } };
    }
    return null;
  };
}

@Component({
  selector: 'app-scores',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, DatePipe, DecimalPipe],
  templateUrl: './scores.html',
  styleUrl: './scores.css',
})
export class ScoresComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly playerService = inject(PlayerService);
  private readonly matchService = inject(MatchService);
  private readonly scoreService = inject(ScoreService);

  protected readonly players = signal<Player[]>([]);
  protected readonly matches = signal<Match[]>([]);
  protected readonly scores = signal<Score[]>([]);

  protected readonly selectedPlayerId = signal<string>('');
  protected readonly selectedMatchId = signal<string>('');

  protected readonly loading = signal(false);
  protected readonly submitting = signal(false);
  protected readonly loadError = signal<string | null>(null);
  protected readonly submitError = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly scoreForm = this.fb.nonNullable.group({
    playerId: ['', [positiveIdValidator]],
    matchId: ['', [positiveIdValidator]],
    points: ['', [pointsValidator(0, 1000000)]],
  });

  protected readonly playerNameMap = computed(() => {
    const map = new Map<number, string>();
    for (const player of this.players()) {
      map.set(player.playerId, player.username);
    }
    return map;
  });

  protected readonly matchNameMap = computed(() => {
    const map = new Map<number, string>();
    for (const match of this.matches()) {
      map.set(match.matchId, match.matchName);
    }
    return map;
  });

  protected readonly duplicateScoreExists = computed(() => {
    const playerId = Number(this.selectedPlayerId());
    const matchId = Number(this.selectedMatchId());
    if (!Number.isInteger(playerId) || playerId <= 0 || !Number.isInteger(matchId) || matchId <= 0) {
      return false;
    }
    return this.scores().some(
      (score) => score.playerId === playerId && score.matchId === matchId
    );
  });

  protected readonly sortedScores = computed(() =>
    [...this.scores()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly canSubmitScores = computed(
    () => this.players().length > 0 && this.matches().length > 0
  );

  protected get playerIdControl() {
    return this.scoreForm.controls.playerId;
  }

  protected get matchIdControl() {
    return this.scoreForm.controls.matchId;
  }

  protected get pointsControl() {
    return this.scoreForm.controls.points;
  }

  ngOnInit(): void {
    this.loadData();
  }

  protected loadData(): void {
    this.loading.set(true);
    this.loadError.set(null);

    forkJoin({
      players: this.playerService.getPlayers(),
      matches: this.matchService.getMatches(),
      scores: this.scoreService.getScores(),
    }).subscribe({
      next: ({ players, matches, scores }) => {
        this.players.set(players);
        this.matches.set(matches);
        this.scores.set(scores);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.loadError.set(
          extractApiErrorMessage(err, 'Failed to load players, matches, and scores from the API.')
        );
        this.loading.set(false);
      },
    });
  }

  protected onPlayerChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedPlayerId.set(target.value);
  }

  protected onMatchChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedMatchId.set(target.value);
  }

  protected getPlayerLabel(playerId: number): string {
    return this.playerNameMap().get(playerId) ?? `Player #${playerId}`;
  }

  protected getMatchLabel(matchId: number): string {
    return this.matchNameMap().get(matchId) ?? `Match #${matchId}`;
  }

  protected submitScore(): void {
    this.submitError.set(null);
    this.successMessage.set(null);

    if (this.scoreForm.invalid) {
      this.scoreForm.markAllAsTouched();
      return;
    }

    const playerId = Number(this.playerIdControl.value);
    const matchId = Number(this.matchIdControl.value);
    const points = Number(String(this.pointsControl.value).trim());

    this.submitting.set(true);

    this.scoreService.createScore({ playerId, matchId, points }).subscribe({
      next: (created) => {
        this.submitting.set(false);
        this.successMessage.set(
          `Score saved: ${this.getPlayerLabel(created.playerId)} earned ${created.points.toLocaleString()} points in ${this.getMatchLabel(created.matchId)} (Score ID #${created.scoreId}).`
        );
        this.scoreForm.reset({ playerId: '', matchId: '', points: '' });
        this.selectedPlayerId.set('');
        this.selectedMatchId.set('');
        this.loadData();
      },
      error: (err: unknown) => {
        this.submitting.set(false);
        this.submitError.set(
          extractApiErrorMessage(err, 'Failed to submit score. Please try again.')
        );
      },
    });
  }
}
