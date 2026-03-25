export class KlarnaAssetUrl {
  public descriptive: string;
  public standard: string;
}

export class KlarnaPaymentMethod {
  public identifier: string;
  public name: string;
  public asset_urls: KlarnaAssetUrl;

  public checkout: () => void;
}

export class KlarnaPaymentResponse {
  public session_id: string;
  public client_token: string;
  public payment_method_categories: KlarnaPaymentMethod[];
}
