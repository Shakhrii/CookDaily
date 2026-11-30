import { RecipesList } from "@/components/RecipesList";
import cls from "./RecipesPage.module.css";
import { Pagination } from "@/components/Pagination";
import { useState } from "react";

export default function RecipesPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  }

  return (
    <div className={cls.wrapper}>
      <div className={cls.section}>
        <RecipesList />
        <div className={cls.pagination}>
          <Pagination page={currentPage} totalPages={50} onPageChange={handlePageChange} />
        </div>
      </div>
    </div>
  );
}
