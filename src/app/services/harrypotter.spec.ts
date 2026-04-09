import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { Character } from '../models/character';
import { Harrypotter, HP_API_BASE, NO_HOUSE_VALUE } from './harrypotter';

describe('Harrypotter', () => {
  let service: Harrypotter;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Harrypotter);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getAllCharacters should GET /characters', () => {
    const mock: Character[] = [
      {
        id: '1',
        name: 'Test',
        house: 'Gryffindor',
        image: '',
      },
    ];
    service.getAllCharacters().subscribe((data) => expect(data).toEqual(mock));
    const req = httpMock.expectOne(`${HP_API_BASE}/characters`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('getCharactersByHouse should GET /characters/house/:house', () => {
    service.getCharactersByHouse('Slytherin').subscribe();
    const req = httpMock.expectOne(`${HP_API_BASE}/characters/house/Slytherin`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('getCharactersByHouse(NO_HOUSE) should filter client-side', () => {
    const all: Character[] = [
      { id: '1', name: 'A', house: '', image: '' },
      { id: '2', name: 'B', house: 'Gryffindor', image: '' },
    ];
    service.getCharactersByHouse(NO_HOUSE_VALUE).subscribe((data) => {
      expect(data.length).toBe(1);
      expect(data[0].id).toBe('1');
    });
    const req = httpMock.expectOne(`${HP_API_BASE}/characters`);
    req.flush(all);
  });

  it('getCharacterById should map first array element', () => {
    const row: Character = {
      id: 'x',
      name: 'N',
      house: 'Hufflepuff',
      image: 'i',
    };
    service.getCharacterById('x').subscribe((c) => expect(c).toEqual(row));
    const req = httpMock.expectOne(`${HP_API_BASE}/character/x`);
    req.flush([row]);
  });

  it('getCharacterById should return null for empty array', () => {
    service.getCharacterById('missing').subscribe((c) => expect(c).toBeNull());
    const req = httpMock.expectOne(`${HP_API_BASE}/character/missing`);
    req.flush([]);
  });
});
