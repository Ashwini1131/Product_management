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
      <img src="{{ product.imgUrl }}" />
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
    padding: 15px;
    margin: 12px;
    width: 220px;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    transition: transform 0.2s;
  }

  .card:hover {
    transform: scale(1.05);
  }

  img {
    width: 100%;
    border-radius: 8px;
  }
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