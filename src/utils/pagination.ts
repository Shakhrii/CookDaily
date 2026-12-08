import { LIMIT_ITEMS_ON_PAGE } from "./constants";

export function getOffset(page: number) {
  return (page - 1) * LIMIT_ITEMS_ON_PAGE;
}

export function getTotalPages(total: number) {
  return Math.ceil(total / LIMIT_ITEMS_ON_PAGE);
}