import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from '../../../../shared/ui/button/button.component';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title.component';

@Component({
  selector: 'app-tiktok-section',
  standalone: true,
  imports: [Button, SectionTitle],
  templateUrl: './tiktok-section.component.html',
  styleUrl: './tiktok-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TikTokSection {}
