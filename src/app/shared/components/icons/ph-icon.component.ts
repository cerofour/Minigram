import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type PhIconName =
  | 'check'
  | 'x'
  | 'warning'
  | 'user'
  | 'house'
  | 'sign-out'
  | 'heart';

@Component({
  selector: 'app-ph-icon',
  standalone: true,
  templateUrl: './ph-icon.component.html',
  styleUrl: './ph-icon.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhIconComponent {
  readonly name = input.required<PhIconName>();
  readonly size = input<number>(20);

  get classes(): string {
    return "ph ph-" + this.name();
  }
}
