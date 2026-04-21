import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTS } from './data/mock_data';
import { ProductCardComponent } from './components/product-card/product-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  search = signal('');
  products = signal(PRODUCTS);

  filteredProducts = computed(() =>
    this.products().filter(p =>
      p.name.toLowerCase().includes(this.search().toLowerCase())
    )
  );
}