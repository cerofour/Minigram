import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { PhIconComponent, PhIconName } from '../icons/ph-icon.component';

type NavItem = {
  id: string;
  label: string;
  route: string;
  icon: PhIconName;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'me', label: 'Profile', route: '/me', icon: 'user' },
  { id: 'feed', label: 'Home', route: '/feed', icon: 'house' },
];

@Component({
  selector: 'app-sidebar-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, PhIconComponent],
  templateUrl: './sidebar-nav.component.html',
  styleUrl: './sidebar-nav.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarNavComponent {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  protected readonly items = NAV_ITEMS;

  protected readonly currentRoute = computed(() => this.router.url);

  protected isActive(route: string): boolean {
    return this.currentRoute().startsWith(route);
  }

  protected signOut(): void {
    this.auth.signOut();
    this.router.navigate(['/login']);
  }
}

