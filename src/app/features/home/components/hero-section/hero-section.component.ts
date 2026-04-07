import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from '../../../../shared/ui/button/button.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [Button],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection {}
