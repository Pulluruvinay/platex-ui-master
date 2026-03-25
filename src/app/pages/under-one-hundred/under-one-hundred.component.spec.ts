import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnderOneHundredComponent } from './under-one-hundred.component';

describe('UnderOneHundredComponent', () => {
  let component: UnderOneHundredComponent;
  let fixture: ComponentFixture<UnderOneHundredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnderOneHundredComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnderOneHundredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
