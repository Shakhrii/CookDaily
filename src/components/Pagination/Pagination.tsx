import { getPageItems } from "@/utils/getPageItems";
import cls from "./Pagination.module.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {

  return (
    <ul className={cls.pagination}>
      <li>
        <button
          type="button"
          className={cls.paginationItem}
          aria-label="Предыдущая страница"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ArrowIcon className={cls.flip} />
        </button>
      </li>

      {getPageItems(page, totalPages).map((item) =>
        typeof item === "number" ? (
          <li key={item}>
            <button
              type="button"
              className={`${cls.paginationItem} ${item === page ? cls.active : ""}`}
              aria-current={item === page ? "page" : undefined}
              aria-label={`Страница ${item}`}
              onClick={() => onPageChange(item)}
            >
              {item}
            </button>
          </li>
        ) : (
          <li key={item} className={cls.empty} aria-hidden="true">
            …
          </li>
        ),
      )}

      <li>
        <button
          type="button"
          className={cls.paginationItem}
          aria-label="Следующая страница"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ArrowIcon />
        </button>
      </li>
    </ul>
  );
}
