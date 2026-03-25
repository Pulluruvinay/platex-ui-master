import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivateNumberPlatesComponent } from './private-number-plates.component';

describe('PrivateNumberPlatesComponent', () => {
  let component: PrivateNumberPlatesComponent;
  let fixture: ComponentFixture<PrivateNumberPlatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivateNumberPlatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrivateNumberPlatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
