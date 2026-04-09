import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

import { Character } from '../../models/character';
import { Harrypotter } from '../../services/harrypotter';

@Component({
  selector: 'app-characterlist',
  imports: [RouterLink, MatCardModule, MatProgressSpinnerModule, MatButtonModule],
  templateUrl: './characterlist.html',
  styleUrl: './characterlist.css',
})
export class Characterlist {
  private readonly api = inject(Harrypotter);

  protected readonly characters = signal<Character[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  constructor() {
    this.api
      .getAllCharacters()
      .pipe(
        catchError(() => {
          this.error.set('Could not load characters. Try again later.');
          return of<Character[]>([]);
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((data) => this.characters.set(data));
  }
}
