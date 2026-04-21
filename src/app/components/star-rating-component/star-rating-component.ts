import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      *ngFor="let star of stars; let i = index"
      (click)="rate(i + 1)"
      [ngClass]="{ filled: i < rating, empty: i >= rating }"
    >
      ★
    </span>
  `,
  styles: [`
    span { cursor: pointer; font-size: 20px; }
    .filled { color: gold; }
    .empty { color: lightgray; }
  `]
})
export class StarRatingComponent {
  @Input() rating = 0;
  @Output() ratingChange = new EventEmitter<number>();

  stars = Array(5).fill(0);

  rate(value: number) {
    this.ratingChange.emit(value);
  }
}