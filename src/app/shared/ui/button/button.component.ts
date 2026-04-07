import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
  @Input({ required: true }) label!: string;
  @Input() routerLink?: string | unknown[];
  @Input() href?: string;
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() target: '_self' | '_blank' = '_self';

  protected get className(): string {
    return `app-button app-button--${this.variant}`;
  }

  protected get rel(): string | null {
    return this.target === '_blank' ? 'noreferrer noopener' : null;
  }
}
