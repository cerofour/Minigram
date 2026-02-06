import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment';
import type { PaginatedResponse, PostWithUserDetails } from '../models/feed.models';

@Injectable({ providedIn: 'root' })
export class FeedService {
  private readonly baseUrl = `${environment.apiBaseUrl}/api/v1/feed`;

  constructor(private readonly http: HttpClient) {}

  getFeed(page: number, size: number) {
    const params = new HttpParams()
      .set('pageable.page', String(page))
      .set('pageable.size', String(size))
      .set('pageable.sort', 'createdAt,DESC');

    return this.http.get<PaginatedResponse<PostWithUserDetails>>(this.baseUrl, {
      params,
    });
  }
}

