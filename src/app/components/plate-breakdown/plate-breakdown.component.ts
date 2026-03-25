import { Component, Input, OnInit } from '@angular/core';
import { Registration } from 'src/app/models/registration';

@Component({
  selector: 'pla-plate-breakdown',
  templateUrl: './plate-breakdown.component.html',
  styleUrls: ['./plate-breakdown.component.css'],
})
export class PlateBreakdownComponent implements OnInit {
  @Input('registration') public registration: Registration;

  constructor() {}

  ngOnInit(): void {}
}
