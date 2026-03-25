import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateBreakdownComponent } from './plate-breakdown.component';

describe('PlateBreakdownComponent', () => {
  let component: PlateBreakdownComponent;
  let fixture: ComponentFixture<PlateBreakdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateBreakdownComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateBreakdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
