import { CompareResult } from '../compare-result';

export class PlateSeller extends CompareResult {
  public siteName: string;
  public purchaseUrl: string;
  public registrationPrice: number;
  public totalPrice: number;
  public VAT: number;
  public financeAvailable: boolean;
  public transferServiceFee: number;
}
