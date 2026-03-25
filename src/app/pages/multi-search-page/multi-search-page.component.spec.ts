import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultiSearchPageComponent } from './multi-search-page.component';

describe('MultiSearchPageComponent', () => {
  let component: MultiSearchPageComponent;
  let fixture: ComponentFixture<MultiSearchPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MultiSearchPageComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultiSearchPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
