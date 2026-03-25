import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateModalComponent } from './plate-modal.component';

describe('PlateModalComponent', () => {
  let component: PlateModalComponent;
  let fixture: ComponentFixture<PlateModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
