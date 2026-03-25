import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InitialsPopularityTableComponent } from './initials-popularity-table.component';

describe('InitialsPopularityTableComponent', () => {
  let component: InitialsPopularityTableComponent;
  let fixture: ComponentFixture<InitialsPopularityTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InitialsPopularityTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InitialsPopularityTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
