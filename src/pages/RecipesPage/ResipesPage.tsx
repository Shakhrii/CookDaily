import { RecipesList } from "@/components/RecipesList";
import cls from "./RecipesPage.module.css";
import { Pagination } from "@/components/Pagination";
import { useState } from "react";
import { useGetRecipesQuery } from "@/api/recipesApi";
import { Loader } from "@/components/Loader";
import { getOffset, getTotalPages } from "@/utils/pagination";

export default function RecipesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  
  const { data, isLoading, isError } = useGetRecipesQuery({
    limit: 6,
    skip: getOffset(currentPage),
  },);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  }

  return (
    <div className={cls.wrapper}>
      <div className={cls.section}>
        {isLoading && <Loader/>}
        <RecipesList recipes={data?.recipes} />
        <div className={cls.pagination}>
          <Pagination page={currentPage} totalPages={getTotalPages(data?.total || 0)} onPageChange={handlePageChange} />
        </div>
      </div>
    </div>
  );
}
