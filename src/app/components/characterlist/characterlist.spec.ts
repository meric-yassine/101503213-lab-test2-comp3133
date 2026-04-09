import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HP_API_BASE } from '../../services/harrypotter';
import { Characterlist } from './characterlist';

describe('Characterlist', () => {
  let component: Characterlist;
  let fixture: ComponentFixture<Characterlist>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Characterlist],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Characterlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
    httpMock.expectOne(`${HP_API_BASE}/characters`).flush([]);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
