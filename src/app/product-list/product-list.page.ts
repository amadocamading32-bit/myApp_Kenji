import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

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
  standalone: true,  // important!
  imports: [CommonModule, IonicModule]  // <-- dito mo ilalagay ang mga kailangan ng template
})
export class ProductListPage {

  products: Product[] = [
    { id: 1, name: 'Product 1', price: 10.99, image: 'assets/product1.jpg', description: 'Description 1' },
    { id: 2, name: 'Product 2', price: 19.99, image: 'assets/product2.jpg', description: 'Description 2' },
  ];

}
