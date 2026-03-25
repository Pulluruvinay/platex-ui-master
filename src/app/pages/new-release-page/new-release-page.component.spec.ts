import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewReleasePageComponent } from './new-release-page.component';

describe('NewReleasePageComponent', () => {
  let component: NewReleasePageComponent;
  let fixture: ComponentFixture<NewReleasePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewReleasePageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewReleasePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
