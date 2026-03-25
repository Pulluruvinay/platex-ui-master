import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateOptionSelectionComponent } from './plate-option-selection.component';

describe('PlateOptionSelectionComponent', () => {
  let component: PlateOptionSelectionComponent;
  let fixture: ComponentFixture<PlateOptionSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateOptionSelectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateOptionSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
