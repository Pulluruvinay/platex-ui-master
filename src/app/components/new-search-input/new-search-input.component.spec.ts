import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewSearchInputComponent } from './new-search-input.component';

describe('NewSearchInputComponent', () => {
  let component: NewSearchInputComponent;
  let fixture: ComponentFixture<NewSearchInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewSearchInputComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewSearchInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
