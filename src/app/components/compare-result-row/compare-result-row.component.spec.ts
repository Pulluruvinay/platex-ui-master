import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareResultRowComponent } from './compare-result-row.component';

describe('CompareResultRowComponent', () => {
  let component: CompareResultRowComponent;
  let fixture: ComponentFixture<CompareResultRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompareResultRowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompareResultRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
