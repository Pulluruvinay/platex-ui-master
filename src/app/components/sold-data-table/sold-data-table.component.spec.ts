import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoldDataTableComponent } from './sold-data-table.component';

describe('SoldDataTableComponent', () => {
  let component: SoldDataTableComponent;
  let fixture: ComponentFixture<SoldDataTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoldDataTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoldDataTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
