import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberPlateTypesComponent } from './number-plate-types.component';

describe('NumberPlateTypesComponent', () => {
  let component: NumberPlateTypesComponent;
  let fixture: ComponentFixture<NumberPlateTypesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NumberPlateTypesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NumberPlateTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
