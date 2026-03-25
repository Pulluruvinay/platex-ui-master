export interface IProduct {
  price: number;
  quantity: number;
  type: 'registration' | 'extra' | 'listing';
  name: string;
}
