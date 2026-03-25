import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareResultsTableComponent } from './compare-results-table.component';

describe('CompareResultsTableComponent', () => {
  let component: CompareResultsTableComponent;
  let fixture: ComponentFixture<CompareResultsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompareResultsTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompareResultsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
