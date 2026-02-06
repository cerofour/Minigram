import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FeedService } from '../../core/services/feed.service';
import type { PageMetadata, PostWithUserDetails } from '../../core/models/feed.models';
import { SidebarNavComponent } from '../../shared/components/sidebar/sidebar-nav.component';
import { PhIconComponent } from '../../shared/components/icons/ph-icon.component';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule, SidebarNavComponent, PhIconComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeedComponent {
  private readonly feedService = inject(FeedService);

  readonly posts = signal<PostWithUserDetails[]>([]);
  readonly pagination = signal<PageMetadata | null>(null);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);
  readonly currentPage = signal(0);
  readonly pageSize = 10;

  private readonly likedIds = signal<Set<string>>(new Set());

  constructor() {
    this.loadPage(0);
  }

  /**
   * Liking functionality still local, there is no corresponding API endpoint yet.
   */
  protected isLiked(postId: string): boolean {
    return this.likedIds().has(postId);
  }

  protected toggleLike(postId: string): void {
    const next = new Set(this.likedIds());
    if (next.has(postId)) {
      next.delete(postId);
    } else {
      next.add(postId);
    }
    this.likedIds.set(next);
  }

  protected loadPage(page: number): void {
    const meta = this.pagination();
    if (meta && (page < 0 || page >= meta.totalPages)) return;

    this.isLoading.set(true);
    this.error.set(null);
    this.currentPage.set(page);

    this.feedService.getFeed(page, this.pageSize).subscribe({
      next: (response) => {
        this.posts.set(response.data);
        this.pagination.set(response.pagination);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el feed. Intenta de nuevo.');
        this.isLoading.set(false);
      },
    });
  }

  protected goToPreviousPage(): void {
    const page = this.currentPage();
    if (page > 0) this.loadPage(page - 1);
  }

  protected goToNextPage(): void {
    const meta = this.pagination();
    if (!meta) return;
    const page = this.currentPage();
    if (page < meta.totalPages - 1) this.loadPage(page + 1);
  }

  protected pageNumbers(): number[] {
    const meta = this.pagination();
    if (!meta) return [];
    const total = meta.totalPages;
    const current = this.currentPage();

    if (total <= 10) return Array.from({ length: total }, (_, i) => i);

    const pages = new Set<number>();
    pages.add(0);
    pages.add(total - 1);
    for (let p = current - 1; p <= current + 1; p += 1) {
      if (p > 0 && p < total - 1) pages.add(p);
    }
    return Array.from(pages).sort((a, b) => a - b);
  }
}
