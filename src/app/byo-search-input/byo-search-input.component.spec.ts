import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ByoSearchInputComponent } from './byo-search-input.component';

describe('ByoSearchInputComponent', () => {
  let component: ByoSearchInputComponent;
  let fixture: ComponentFixture<ByoSearchInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ByoSearchInputComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ByoSearchInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
