import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Product } from '../../../../shared/models/product.model';
import { Button } from '../../../../shared/ui/button/button.component';
import { ProductCard } from '../../../../shared/ui/product-card/product-card.component';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title.component';

@Component({
  selector: 'app-products-preview-section',
  standalone: true,
  imports: [Button, ProductCard, SectionTitle],
  templateUrl: './products-preview-section.component.html',
  styleUrl: './products-preview-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsPreviewSection {
  @Input() products: Product[] = [];

  protected get previewProducts(): Product[] {
    return this.products.slice(0, 3);
  }
}
