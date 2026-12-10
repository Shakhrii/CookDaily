import { Recipe } from "@/types/recipes";
import cls from './CardDetail.module.css';
import { Button } from "../Button";

export default function CardDetail({ ...recipe }: Recipe) {
  return (
    <div className={cls.cardWrapper}>
      <div className={cls.header}>
        <img className={cls.photo} src={recipe.image} alt='pizza photo' />
        <div className={cls.description}>
          <h1 className={cls.name}>{recipe.name}</h1>
          <div className={cls.additional}>
            <div className={cls.rating}>{recipe.rating}</div>
            <div className={cls.reviews}>{recipe.reviewCount}</div>
            <div className={cls.cuisine}>{recipe.cuisine}</div>
            <div className={cls.meal}>{recipe.mealType}</div>
          </div>
          <Button>Убрать из избранного</Button>
        </div>
      </div>
    </div>
  )
}