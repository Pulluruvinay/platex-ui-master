import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetricPortalComponent } from './metric-portal.component';

describe('MetricPortalComponent', () => {
  let component: MetricPortalComponent;
  let fixture: ComponentFixture<MetricPortalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MetricPortalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MetricPortalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
