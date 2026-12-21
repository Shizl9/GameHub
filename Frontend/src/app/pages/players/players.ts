import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { Player } from '../../core/models/player.model';
import { PlayerService } from '../../core/services/player.service';
import { extractApiErrorMessage } from '../../core/utils/api-error.util';

function trimmedLengthValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = typeof control.value === 'string' ? control.value : '';
    const trimmed = raw.trim();
    if (trimmed.length === 0) {
      return { required: true };
    }
    if (trimmed.length < min) {
      return { minlength: { requiredLength: min, actualLength: trimmed.length } };
    }
    if (trimmed.length > max) {
      return { maxlength: { requiredLength: max, actualLength: trimmed.length } };
    }
    return null;
  };
}

@Component({
  selector: 'app-players',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './players.html',
  styleUrl: './players.css',
})
export class PlayersComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly playerService = inject(PlayerService);

  protected readonly players = signal<Player[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly loading = signal(false);
  protected readonly submitting = signal(false);
  protected readonly loadError = signal<string | null>(null);
  protected readonly submitError = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly playerForm = this.fb.nonNullable.group({
    username: ['', [trimmedLengthValidator(3, 50)]],
  });

  protected readonly filteredPlayers = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const list = this.players();
    if (!query) {
      return list;
    }
    return list.filter(
      (player) =>
        player.username.toLowerCase().includes(query) ||
        String(player.playerId).includes(query)
    );
  });

  protected readonly activeCount = computed(
    () => this.players().filter((player) => player.isActive).length
  );

  protected get usernameControl() {
    return this.playerForm.controls.username;
  }

  ngOnInit(): void {
    this.loadPlayers();
  }

  protected loadPlayers(): void {
    this.loading.set(true);
    this.loadError.set(null);

    this.playerService.getPlayers().subscribe({
      next: (players) => {
        this.players.set(players);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.loadError.set(
          extractApiErrorMessage(err, 'Failed to load players from the API.')
        );
        this.loading.set(false);
      },
    });
  }

  protected onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
  }

  protected clearSearch(): void {
    this.searchTerm.set('');
  }

  protected submitPlayer(): void {
    this.submitError.set(null);
    this.successMessage.set(null);

    if (this.playerForm.invalid) {
      this.playerForm.markAllAsTouched();
      return;
    }

    const username = this.usernameControl.value.trim();
    this.submitting.set(true);

    this.playerService.createPlayer({ username }).subscribe({
      next: (created) => {
        this.submitting.set(false);
        this.successMessage.set(
          `Player "${created.username}" was created successfully (ID #${created.playerId}).`
        );
        this.playerForm.reset({ username: '' });
        this.loadPlayers();
      },
      error: (err: unknown) => {
        this.submitting.set(false);
        this.submitError.set(
          extractApiErrorMessage(err, 'Failed to create player. Please try again.')
        );
      },
    });
  }
}
