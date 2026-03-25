import { PlatePaymentDetails } from './platePaymentDetails';

export class CartItem {
  public registration: PlatePaymentDetails;

  constructor(reg: PlatePaymentDetails) {
    this.registration = reg;
  }
}
