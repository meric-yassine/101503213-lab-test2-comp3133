import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Characterfilter } from './characterfilter';

describe('Characterfilter', () => {
  let component: Characterfilter;
  let fixture: ComponentFixture<Characterfilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Characterfilter],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Characterfilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
