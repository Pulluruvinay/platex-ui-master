import { Component, Input, OnInit } from '@angular/core';
import { Listing } from 'src/app/models/listing';

@Component({
  selector: 'pla-listing-card',
  templateUrl: './listing-card.component.html',
  styleUrls: ['./listing-card.component.css'],
})
export class ListingCardComponent implements OnInit {
  @Input()
  public listing: Listing;

  constructor() {}

  ngOnInit(): void {}
}
