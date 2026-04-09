import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { HP_API_BASE } from '../../services/harrypotter';
import { Characterdetails } from './characterdetails';

describe('Characterdetails', () => {
  let component: Characterdetails;
  let fixture: ComponentFixture<Characterdetails>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Characterdetails],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: '861c4cde-2f0f-4796-8d8f-9492e74b2573' })),
          },
        },
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Characterdetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
    httpMock
      .expectOne(`${HP_API_BASE}/character/861c4cde-2f0f-4796-8d8f-9492e74b2573`)
      .flush([
        {
          id: '861c4cde-2f0f-4796-8d8f-9492e74b2573',
          name: 'Luna Lovegood',
          species: 'human',
          house: 'Ravenclaw',
          wizard: true,
          ancestry: '',
          wand: { wood: '', core: '', length: null },
          actor: 'Evanna Lynch',
          image: '',
        },
      ]);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
