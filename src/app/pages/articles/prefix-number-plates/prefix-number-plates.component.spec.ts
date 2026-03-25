import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrefixNumberPlatesComponent } from './prefix-number-plates.component';

describe('PrefixNumberPlatesComponent', () => {
  let component: PrefixNumberPlatesComponent;
  let fixture: ComponentFixture<PrefixNumberPlatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrefixNumberPlatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrefixNumberPlatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
