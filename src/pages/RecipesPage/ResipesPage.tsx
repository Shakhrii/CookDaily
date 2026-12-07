import { RecipesList } from "@/components/RecipesList";
import cls from "./RecipesPage.module.css";
import { Pagination } from "@/components/Pagination";
import { useGetRecipesQuery } from "@/api/recipesApi";
import { Loader } from "@/components/Loader";
import { getOffset, getTotalPages, LIMIT } from "@/utils/pagination";
import { useSearchParams } from "react-router";
import { Search } from "@/components/Search";
import { ListEmpty } from "@/components/ListEmpty";
import { Title } from "@/components/Title";

export default function RecipesPage() {
  const [searchParam, setSearchParams] = useSearchParams();

  const { data, isLoading, isFetching } = useGetRecipesQuery({
    limit: LIMIT,
    skip: getOffset(Number(searchParam.get('page')) || 1),
    q: searchParam.get('q') || '',
  });

  const handlePageChange = (page: number) => {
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
        <div className={cls.titleWrapper}>
          <Title title="Рецепты" count={data?.total || 0} />
          <Search
            key={searchParam.get('q')}
            value={searchParam.get('q') || ''}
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
              page={Number(searchParam.get('page')) || 1}
              totalPages={getTotalPages(data?.total || 0)}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}
