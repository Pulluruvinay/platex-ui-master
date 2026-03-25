import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InitialsPopularityDataComponent } from './initials-popularity-data.component';

describe('InitialsPopularityDataComponent', () => {
  let component: InitialsPopularityDataComponent;
  let fixture: ComponentFixture<InitialsPopularityDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InitialsPopularityDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InitialsPopularityDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
