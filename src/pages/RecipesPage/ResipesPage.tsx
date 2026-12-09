import { RecipesList } from "@/components/RecipesList";
import cls from "./RecipesPage.module.css";
import { Pagination } from "@/components/Pagination";
import { useGetRecipesQuery } from "@/api/recipesApi";
import { Loader } from "@/components/Loader";
import { getOffset, getTotalPages } from "@/utils/pagination";
import { useSearchParams } from "react-router";
import { Search } from "@/components/Search";
import { ListEmpty } from "@/components/ListEmpty";
import { Title } from "@/components/Title";
import { LIMIT_ITEMS_ON_PAGE, MEAL_TYPES } from "@/utils/constants";
import { DropDownList } from "@/components/DropDownList";
import { useState } from "react";

export default function RecipesPage() {
  const [searchParam, setSearchParams] = useSearchParams();
  const [filterValue, setFilterValue] = useState('');

  const { data, isLoading, isFetching } = useGetRecipesQuery({
    limit: LIMIT_ITEMS_ON_PAGE,
    skip: getOffset(Number(searchParam.get("page")) || 1),
    q: searchParam.get("q") || "",
    filter: filterValue,
  });

  const handlePageChange = (page: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(page));
      return next;
    });
  };

  const handleSearch = (text: string) => {
    setFilterValue('');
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

  const handleFilter = (value: string) => {
    if (value && value != 'all') {
      setFilterValue(value);
    } else {
      setFilterValue('');
    }

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", "1");
        next.delete("q");

        return next;
      },
      { replace: true },
    );
  }

  return (
    <div className={cls.wrapper}>
      <div className={cls.section}>
        <div className={cls.titleWrapper}>
          <Title title="Рецепты" count={data?.total || 0} />
          {data?.recipes.length != 0 && (
          <div className={cls.pagination}>
            <Pagination
              page={Number(searchParam.get("page")) || 1}
              totalPages={getTotalPages(data?.total || 0)}
              onPageChange={handlePageChange}
            />
          </div>
        )}
          <div className={cls.settingsWrapper}>
            <Search
              key={searchParam.get("q")}
              value={searchParam.get("q") || ""}
              handleSearch={handleSearch}
            />
            <DropDownList value={filterValue || 'all'} values={MEAL_TYPES} handler={handleFilter} />
          </div>
        </div>
        {isLoading || isFetching ? (
          <Loader />
        ) : data?.recipes.length != 0 ? (
          <RecipesList recipes={data?.recipes} />
        ) : (
          <ListEmpty
            value={searchParam.get("q") || ""}
            handleClear={() => handleSearch("")}
          />
        )}
      </div>
    </div>
  );
}
