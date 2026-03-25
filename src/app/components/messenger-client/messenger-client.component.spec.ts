import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessengerClientComponent } from './messenger-client.component';

describe('MessengerClientComponent', () => {
  let component: MessengerClientComponent;
  let fixture: ComponentFixture<MessengerClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MessengerClientComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MessengerClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
