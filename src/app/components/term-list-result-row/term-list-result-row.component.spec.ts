import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermListResultRowComponent } from './term-list-result-row.component';

describe('SearchResultRowComponent', () => {
  let component: TermListResultRowComponent;
  let fixture: ComponentFixture<TermListResultRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TermListResultRowComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TermListResultRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
