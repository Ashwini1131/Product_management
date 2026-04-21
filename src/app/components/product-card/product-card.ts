import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../data/mock_data';
import { StarRatingComponent } from '../star-rating-component/star-rating-component';
import { CurrencyFormatterPipe } from '../../pipes/currency-formatter.pipe';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, StarRatingComponent, CurrencyFormatterPipe, TimeAgoPipe],
  template: `
    <div class="card" [ngStyle]="{ borderColor: stockColor }">
      <img src="https://via.placeholder.com/150" />
      <h3>{{ product.name }}</h3>
      <p>{{ product.description }}</p>
      <p>{{ product.price | currencyFormatter:'INR' }}</p>
      <p>Added: {{ product.addedDate | timeAgo }}</p>

      <app-star-rating
        [rating]="product.rating"
        (ratingChange)="updateRating($event)">
      </app-star-rating>
    </div>
  `,
  styles: [`
    .card {
      border: 2px solid;
      padding: 10px;
      margin: 10px;
      width: 200px;
    }
    img { width: 100%; }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;

  get stockColor() {
    return this.product.stockCount < 5 ? 'red' : 'green';
  }

  updateRating(value: number) {
    this.product.rating = value;
  }
}