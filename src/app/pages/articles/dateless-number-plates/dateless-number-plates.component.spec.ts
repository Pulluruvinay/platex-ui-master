import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatelessNumberPlatesComponent } from './dateless-number-plates.component';

describe('DatelessNumberPlatesComponent', () => {
  let component: DatelessNumberPlatesComponent;
  let fixture: ComponentFixture<DatelessNumberPlatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DatelessNumberPlatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DatelessNumberPlatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
