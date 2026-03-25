export class PaymentMethod {
  constructor(
    public id: number,
    public name: string,
    public viewName: string,
    public active: boolean,
    public viewOrder: number,
    public mounted: boolean
  ) {}
}
