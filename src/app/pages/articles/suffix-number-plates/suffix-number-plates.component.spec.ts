import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuffixNumberPlatesComponent } from './suffix-number-plates.component';

describe('SuffixNumberPlatesComponent', () => {
  let component: SuffixNumberPlatesComponent;
  let fixture: ComponentFixture<SuffixNumberPlatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuffixNumberPlatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuffixNumberPlatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
