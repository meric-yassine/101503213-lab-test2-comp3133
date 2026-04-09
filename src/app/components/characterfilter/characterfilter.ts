import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

import { Character } from '../../models/character';
import { Harrypotter, NO_HOUSE_VALUE } from '../../services/harrypotter';

@Component({
  selector: 'app-characterfilter',
  imports: [
    RouterLink,
    MatFormFieldModule,
    MatSelectModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatButtonModule,
  ],
  templateUrl: './characterfilter.html',
  styleUrl: './characterfilter.css',
})
export class Characterfilter {
  private readonly api = inject(Harrypotter);

  protected readonly houses = [
    { label: 'Gryffindor', value: 'Gryffindor' },
    { label: 'Slytherin', value: 'Slytherin' },
    { label: 'Hufflepuff', value: 'Hufflepuff' },
    { label: 'Ravenclaw', value: 'Ravenclaw' },
    { label: 'No house', value: NO_HOUSE_VALUE },
  ] as const;

  protected readonly characters = signal<Character[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly selected = signal<string | null>(null);

  onHouseChange(event: MatSelectChange): void {
    const house = event.value as string;
    this.selected.set(house);
    this.loading.set(true);
    this.error.set(null);
    this.characters.set([]);

    this.api
      .getCharactersByHouse(house)
      .pipe(
        catchError(() => {
          this.error.set('Could not load characters for that house.');
          return of<Character[]>([]);
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((data) => this.characters.set(data));
  }
}
