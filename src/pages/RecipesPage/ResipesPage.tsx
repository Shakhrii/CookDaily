import { RecipesList } from "@/components/RecipesList";
import cls from "./RecipesPage.module.css";
import { Pagination } from "@/components/Pagination";
import { useEffect, useState } from "react";
import { useGetRecipesQuery } from "@/api/recipesApi";
import { Loader } from "@/components/Loader";
import { getOffset, getTotalPages, LIMIT } from "@/utils/pagination";
import { useSearchParams } from "react-router";
import { Search } from "@/components/Search";
import { ListEmpty } from "@/components/ListEmpty";

export default function RecipesPage() {
  const [searchParam, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(
    Number(searchParam.get("page")) || 1,
  );

  const { data, isLoading, isFetching, isError } = useGetRecipesQuery({
    limit: LIMIT,
    skip: getOffset(currentPage),
    q: searchParam.get("q") || "",
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(page));
      return next;
    });
  };

  const handleSearch = (text: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", "1");
        if (text) next.set("q", text);
        else next.delete("q");

        return next;
      },
      { replace: true },
    );
  };

  return (
    <div className={cls.wrapper}>
      <div className={cls.section}>
        <div className={cls.search}>
          <Search
            value={searchParam.get("q") || ""}
            handleSearch={handleSearch}
          />
        </div>
        {isLoading || isFetching ? (
          <Loader />
        ) : (
          data?.recipes.length != 0 ?
            <RecipesList recipes={data?.recipes} />
          : <ListEmpty value={searchParam.get('q') || ''} handleClear={ () => handleSearch('')}/>
        )}
        {data?.recipes.length != 0 && (
          <div className={cls.pagination}>
            <Pagination
              page={currentPage}
              totalPages={getTotalPages(data?.total || 0)}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}
