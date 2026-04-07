import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MOCK_PRODUCTS } from '../../../../shared/data/mock-products';
import { ProductCard } from '../../../../shared/ui/product-card/product-card.component';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title.component';

@Component({
  selector: 'app-shop-page',
  standalone: true,
  imports: [ProductCard, SectionTitle],
  templateUrl: './shop-page.component.html',
  styleUrl: './shop-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopPage {
  protected readonly products = MOCK_PRODUCTS;
}
