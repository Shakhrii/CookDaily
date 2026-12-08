import { TOTAL_SLOTS_PAGINATION } from "./constants";

export type PageItem = number | 'ellipsis-left' | 'ellipsis-right';

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

export function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= TOTAL_SLOTS_PAGINATION) return range(1, totalPages);

  const left = Math.max(page - 1, 1);
  const right = Math.min(page + 1, totalPages);
  const showLeftDots = left > 2;
  const showRightDots = right < totalPages - 1;

  if (!showLeftDots) {
    return [...range(1, 5), 'ellipsis-right', totalPages];
  }
  if (!showRightDots) {
    return [1, 'ellipsis-left', ...range(totalPages - 4, totalPages)];
  }
  return [1, 'ellipsis-left', ...range(left, right), 'ellipsis-right', totalPages];
}