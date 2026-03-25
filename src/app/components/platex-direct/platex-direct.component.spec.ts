import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatexDirectComponent } from './platex-direct.component';

describe('PlatexDirectComponent', () => {
  let component: PlatexDirectComponent;
  let fixture: ComponentFixture<PlatexDirectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlatexDirectComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlatexDirectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
