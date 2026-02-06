import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-profile-placeholder',
  standalone: true,
  templateUrl: './profile-placeholder.component.html',
  styleUrl: './profile-placeholder.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePlaceholderComponent {}

