import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StickyTabsComponent } from './sticky-tabs.component';

describe('StickyTabsComponent', () => {
  let component: StickyTabsComponent;
  let fixture: ComponentFixture<StickyTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StickyTabsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StickyTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
