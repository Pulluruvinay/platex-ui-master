import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareInlineComponent } from './compare-inline.component';

describe('CompareInlineComponent', () => {
  let component: CompareInlineComponent;
  let fixture: ComponentFixture<CompareInlineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompareInlineComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompareInlineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
