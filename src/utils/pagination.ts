export const LIMIT = 6;

export function getOffset(page: number) {
  return (page - 1) * LIMIT;
}

export function getTotalPages(total: number) {
  return Math.ceil(total / LIMIT);
}