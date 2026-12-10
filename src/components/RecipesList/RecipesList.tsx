import { useNavigate } from "react-router";
import { RecipeCard } from "../RecipeCard";
import cls from "./RecipesList.module.css";
import { Recipe } from "@/types/recipes";

type RecipesListProps = {
  recipes: Recipe[] | undefined;
};

export default function RecipesList({ recipes }: RecipesListProps) {
  const navigate = useNavigate();

  const handleClick = (id: number) => {
    navigate(`/recipe/${id}`);
  }

  return (
    <ul className={cls.list}>
      {recipes?.map((recipe) => (
        <li key={recipe.id} onClick={ () => handleClick(recipe.id)}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  );
}
