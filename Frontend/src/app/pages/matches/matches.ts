import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { Match } from '../../core/models/match.model';
import { MatchService } from '../../core/services/match.service';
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
  selector: 'app-matches',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './matches.html',
  styleUrl: './matches.css',
})
export class MatchesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly matchService = inject(MatchService);

  protected readonly matches = signal<Match[]>([]);
  protected readonly loading = signal(false);
  protected readonly submitting = signal(false);
  protected readonly loadError = signal<string | null>(null);
  protected readonly submitError = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly matchForm = this.fb.nonNullable.group({
    matchName: ['', [trimmedLengthValidator(3, 100)]],
  });

  protected get matchNameControl() {
    return this.matchForm.controls.matchName;
  }

  ngOnInit(): void {
    this.loadMatches();
  }

  protected loadMatches(): void {
    this.loading.set(true);
    this.loadError.set(null);

    this.matchService.getMatches().subscribe({
      next: (matches) => {
        this.matches.set(matches);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.loadError.set(
          extractApiErrorMessage(err, 'Failed to load matches from the API.')
        );
        this.loading.set(false);
      },
    });
  }

  protected submitMatch(): void {
    this.submitError.set(null);
    this.successMessage.set(null);

    if (this.matchForm.invalid) {
      this.matchForm.markAllAsTouched();
      return;
    }

    const matchName = this.matchNameControl.value.trim();
    this.submitting.set(true);

    this.matchService.createMatch({ matchName }).subscribe({
      next: (created) => {
        this.submitting.set(false);
        this.successMessage.set(
          `Match "${created.matchName}" was created with status ${created.status} (ID #${created.matchId}).`
        );
        this.matchForm.reset({ matchName: '' });
        this.loadMatches();
      },
      error: (err: unknown) => {
        this.submitting.set(false);
        this.submitError.set(
          extractApiErrorMessage(err, 'Failed to create match. Please try again.')
        );
      },
    });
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
