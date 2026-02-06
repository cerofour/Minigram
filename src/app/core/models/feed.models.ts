export interface Sort {
  field: string;
  direction: 'ASC' | 'DESC';
}

export interface PageMetadata {
  size: number;
  page: number;
  numberOfElements: number;
  totalElements: number;
  totalPages: number;
  sort?: Sort;
}

export interface PostWithUserDetails {
  id: string;
  pictureLink: string;
  description: string;
  userId: number;
  username: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PageMetadata;
}

