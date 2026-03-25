import { Component, Input, OnInit } from '@angular/core';
import { PlateSeller } from 'src/app/models/thirdPartySeller';

@Component({
  selector: 'pla-plate-seller-row',
  templateUrl: './plate-seller-row.component.html',
  styleUrls: ['./plate-seller-row.component.scss'],
})
export class PlateSellerRowComponent implements OnInit {
  @Input() public isPlatex: boolean;
  @Input() public sellers: PlateSeller[];
  @Input('seller') public _seller: PlateSeller;
  public seller: PlateSeller;

  constructor() {}

  ngOnInit(): void {
    if (this._seller == null) this.seller = this.topSeller();
    else this.seller = this._seller;
  }

  public buy(url: string): void {
    window.open(url, '_blank');
  }

  public trustPilotScoreImage(): string {
    var trustPilotRating = Math.round(this.seller.trustPilotScore * 2) / 2;
    return `https://cdn.trustpilot.net/brand-assets/4.1.0/stars/stars-${trustPilotRating}.svg`;
  }

  public openTPLink(): void {
    window.open(this.seller.trustPilotLink, '_blank');
  }

  private topSeller(): PlateSeller {
    if (this.isPlatex)
      return this.sellers.filter(
        (s) => s.siteName.toLowerCase() == 'platex'
      )[0];
    if (this.sellers == null) return null;
    var valid_sellers = this.sellers.filter((s) => s.totalPrice > 0);
    if (valid_sellers == null) return null;
    var _sellers = valid_sellers.sort((a, b) => a.totalPrice - b.totalPrice);
    return _sellers[0];
  }
}
