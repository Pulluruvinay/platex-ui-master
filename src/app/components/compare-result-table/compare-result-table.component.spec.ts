import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareResultTableComponent } from './compare-result-table.component';

describe('CompareResultTableComponent', () => {
  let component: CompareResultTableComponent;
  let fixture: ComponentFixture<CompareResultTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompareResultTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompareResultTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
