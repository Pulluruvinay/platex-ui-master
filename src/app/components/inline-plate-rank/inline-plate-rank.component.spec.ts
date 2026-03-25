import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InlinePlateRankComponent } from './inline-plate-rank.component';

describe('InlinePlateRankComponent', () => {
  let component: InlinePlateRankComponent;
  let fixture: ComponentFixture<InlinePlateRankComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InlinePlateRankComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InlinePlateRankComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
