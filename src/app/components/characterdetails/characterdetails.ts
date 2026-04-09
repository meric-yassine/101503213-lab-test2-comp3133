import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

import { Character } from '../../models/character';
import { Harrypotter } from '../../services/harrypotter';

@Component({
  selector: 'app-characterdetails',
  imports: [RouterLink, MatCardModule, MatProgressSpinnerModule, MatButtonModule],
  templateUrl: './characterdetails.html',
  styleUrl: './characterdetails.css',
})
export class Characterdetails {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(Harrypotter);

  protected readonly character = signal<Character | null>(null);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const id = params.get('id');
          if (!id) {
            this.notFound.set(true);
            return of<Character | null>(null);
          }
          this.loading.set(true);
          this.notFound.set(false);
          return this.api.getCharacterById(id);
        }),
      )
      .subscribe((c) => {
        this.character.set(c);
        this.notFound.set(!c);
        this.loading.set(false);
      });
  }

  protected wizardLabel(wizard: boolean | undefined): string {
    if (wizard === undefined || wizard === null) {
      return '—';
    }
    return wizard ? 'Yes' : 'No';
  }

  protected wandLength(length: number | null | undefined): string {
    if (length === null || length === undefined) {
      return '—';
    }
    return String(length);
  }
}
