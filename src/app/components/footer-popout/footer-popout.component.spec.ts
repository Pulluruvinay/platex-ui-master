import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterPopoutComponent } from './footer-popout.component';

describe('FooterPopoutComponent', () => {
  let component: FooterPopoutComponent;
  let fixture: ComponentFixture<FooterPopoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FooterPopoutComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterPopoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
