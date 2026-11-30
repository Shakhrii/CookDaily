import { useGetRecipesQuery } from "@/api/recipesApi";
import { RecipeCard } from "../RecipeCard";
import cls from "./RecipesList.module.css";
import { Loader } from "../Loader";
import { Recipe } from "@/types/recipes";

type RecipesListProps = {
  recipes: Recipe[] | undefined;
};

export default function RecipesList({ recipes }: RecipesListProps) {
  return (
    <ul className={cls.list}>
      {recipes?.map((recipe) => (
        <RecipeCard recipe={recipe} />
      ))}
    </ul>
  );
}
