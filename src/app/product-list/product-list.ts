import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Products } from '../models/products';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products = Products.getProducts(); 
}
