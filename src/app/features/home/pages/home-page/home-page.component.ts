import { ChangeDetectionStrategy, Component } from '@angular/core';

import { MOCK_PRODUCTS } from '../../../../shared/data/mock-products';
import { HeroSection } from '../../components/hero-section/hero-section.component';
import { ProductsPreviewSection } from '../../components/products-preview-section/products-preview-section.component';
import { TikTokSection } from '../../components/tiktok-section/tiktok-section.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [HeroSection, TikTokSection, ProductsPreviewSection],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly products = MOCK_PRODUCTS;
}
