import { Component, Input, OnInit } from '@angular/core';
import { CompareResult } from 'src/app/compare-result';

@Component({
  selector: 'pla-compare-result-row',
  templateUrl: './compare-result-row.component.html',
  styleUrls: ['./compare-result-row.component.css'],
})
export class CompareResultRowComponent implements OnInit {
  @Input() public result: CompareResult;
  @Input() public includeTransfer: boolean = true;
  @Input() public includePhysical: boolean = true;

  constructor() {}

  ngOnInit(): void {}

  public openTPLink(): void {
    window.open(this.result.trustPilotLink, '_blank');
  }

  public gotoSite(): void {
    window.open(this.result.url, '_blank');
  }

  public trustPilotScoreImage(): string {
    // console.log(this.result.trustPilotScore);
    var trustPilotRating = Math.round(this.result.trustPilotScore * 2) / 2;
    return `https://cdn.trustpilot.net/brand-assets/4.1.0/stars/stars-${trustPilotRating}.svg`;
  }
}
