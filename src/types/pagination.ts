export type PaginatedData<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
};
