import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Product } from '../../../services/product';
@Component({
  selector: 'app-product-list',
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
   products:any[] = [];

  page = 1;
  pageSize = 5;
  totalCount=0;
  search = '';
  category = '';
  sortBy = '';
 
  constructor(private productService: Product) {}
  
  ngOnInit(): void {
    this.loadProducts();
  }
  loadProducts(){
     this.productService.getProducts(
      this.page,
      this.pageSize,
      this.search,
      this.category,
      this.sortBy
    ).subscribe((res:any)=>{

      this.products = res.data;
      this.totalCount=res.totalCount
      console.log(res);
    });

  
  }
   nextPage(){

    if((this.page * this.pageSize) < this.totalCount){
      this.page++;
      this.loadProducts();
    }

  }

  prevPage(){

    if(this.page > 1){
      this.page--;
      this.loadProducts();
    }

  }
}
