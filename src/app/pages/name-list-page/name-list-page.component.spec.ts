import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NameListPageComponent } from './name-list-page.component';

describe('NameListPageComponent', () => {
  let component: NameListPageComponent;
  let fixture: ComponentFixture<NameListPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NameListPageComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NameListPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
