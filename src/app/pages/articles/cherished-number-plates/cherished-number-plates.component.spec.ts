import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CherishedNumberPlatesComponent } from './cherished-number-plates.component';

describe('CherishedNumberPlatesComponent', () => {
  let component: CherishedNumberPlatesComponent;
  let fixture: ComponentFixture<CherishedNumberPlatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CherishedNumberPlatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CherishedNumberPlatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
