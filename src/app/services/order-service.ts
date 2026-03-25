import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HTTPCONSTANTS } from '../http/http-constants';
import { PlatexListingOrder } from '../models/platexListingOrder';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) {}

  public getOrderDetails(orderId: string): Observable<PlatexListingOrder> {
    return this.http.get<PlatexListingOrder>(
      `${HTTPCONSTANTS.protocol}${HTTPCONSTANTS.apiBaseAddress}/listing/order/${orderId}`
    );
  }
}
