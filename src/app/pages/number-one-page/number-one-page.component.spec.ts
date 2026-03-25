import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberOnePageComponent } from './number-one-page.component';

describe('NumberOnePageComponent', () => {
  let component: NumberOnePageComponent;
  let fixture: ComponentFixture<NumberOnePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NumberOnePageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NumberOnePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
