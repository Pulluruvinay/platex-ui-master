import { IPaymentRequest } from '../IPaymentRequest';
import { IProduct } from '../IProduct';

export class PaypalPrice {
  constructor(public value: string, public currency: string = 'GBP') {}
}

export class PaypalProduct {
  constructor(public amount: PaypalPrice) {}
}

export class PaypalPaymentRequest implements IPaymentRequest {
  public price: number;
  public cancelUrl: string;
  public lineItems: IProduct[];
  public transactionId: string;

  public understandVehicleAge?: boolean;

  public purchase_units: PaypalProduct[];
}
