import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewReleaseMarketDataComponent } from './new-release-market-data.component';

describe('NewReleaseMarketDataComponent', () => {
  let component: NewReleaseMarketDataComponent;
  let fixture: ComponentFixture<NewReleaseMarketDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewReleaseMarketDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewReleaseMarketDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
