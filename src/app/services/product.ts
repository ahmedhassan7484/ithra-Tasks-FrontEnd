import { HttpClient,HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Product {

  apiUrl = "https://localhost:7050/api/products";
  constructor(private http: HttpClient) {}
   getProducts(page:number, pageSize:number, search:string, category:string, sortBy:string) {

    let params=new HttpParams()
    .set('page',page)
    .set('pageSize',pageSize)
    .set('search',search)
    .set('category',category)
    .set('sortBy',sortBy)

      return this.http.get(`${this.apiUrl}/GetProducts`, { params });
   }

   createProduct(productData: any) {
   
    return this.http.post(`${this.apiUrl}/CreateProduct`, productData);
  }

}
