import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Character } from '../models/character';

export const HP_API_BASE = 'https://hp-api.onrender.com/api';

/** Sentinel for characters with no house (filtered client-side). */
export const NO_HOUSE_VALUE = 'NO_HOUSE';

@Injectable({
  providedIn: 'root',
})
export class Harrypotter {
  private readonly http = inject(HttpClient);

  getAllCharacters(): Observable<Character[]> {
    return this.http.get<Character[]>(`${HP_API_BASE}/characters`);
  }

  getCharactersByHouse(house: string): Observable<Character[]> {
    if (house === NO_HOUSE_VALUE) {
      return this.getAllCharacters().pipe(
        map((chars) => chars.filter((c) => !c.house?.trim())),
      );
    }
    return this.http.get<Character[]>(
      `${HP_API_BASE}/characters/house/${encodeURIComponent(house)}`,
    );
  }

  /** API returns a one-element array for a single id. */
  getCharacterById(id: string): Observable<Character | null> {
    return this.http.get<Character[]>(`${HP_API_BASE}/character/${id}`).pipe(
      map((rows) => (rows?.length ? rows[0] : null)),
    );
  }
}
