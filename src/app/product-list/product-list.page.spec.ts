import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
})
export class ProductListPage implements OnInit {

  products: Product[] = [
    { id: 1, name: 'Product 1', price: 10.99, image: 'assets/product1.jpg', description: 'Description 1' },
    { id: 2, name: 'Product 2', price: 19.99, image: 'assets/product2.jpg', description: 'Description 2' },
    { id: 3, name: 'Product 3', price: 5.99, image: 'assets/product3.jpg', description: 'Description 3' },
  ];

  constructor() { }

  ngOnInit() { }

} 

