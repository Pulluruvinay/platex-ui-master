import { IPaymentRequest } from '../IPaymentRequest';
import { IProduct } from '../IProduct';

export class KlarnaPaymentRequest implements IPaymentRequest {
  public price: number;
  public cancelUrl: string;
  public lineItems: IProduct[];
  public transactionId: string;

  public understandVehicleAge?: boolean;
}
