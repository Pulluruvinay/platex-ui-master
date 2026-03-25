import { PlateOwner } from './enums/plateOwner';
import { OptionalExtras } from './optionalExtras';
import { PriceBreakdown } from './priceBreakdown';
import { AddedFee } from './registration';
import { PlateSeller } from './thirdPartySeller';

export class PlatePaymentDetails {
  public id: number;
  public registration: string;
  public formattedRegistration: string;
  public style: string;
  public price: number;
  public plateOwner: PlateOwner;
  public finance: boolean;
  public financeDetails: any; // Finance Details TBD
  public addedFees: AddedFee[];
  public sellersResp: PlateDealerResp;
  public optionalExtras: OptionalExtras[];
  public paymentOptions: any;

  public priceBreakdown: PriceBreakdown;
}

export class PlateDealerResp {
  public sellers: PlateSeller[];
  public lastUpdated: Date;
}
