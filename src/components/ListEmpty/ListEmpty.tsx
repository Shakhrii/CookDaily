import { Button } from '../Button';
import cls from './ListEmpty.module.css';
import searchEmpty from "@/assets/images/search-empty.svg";

type ListEmptyProps = {
  value: string;
  handleClear: () => void;
}

export default function ListEmpty({ value, handleClear }: ListEmptyProps ) {
  return (
    <div className={cls.empty}>
      <div className={cls.imgWrapper}>
        <img src={searchEmpty} alt="лупа" />
      </div>
      <p>Ничего не найдено</p>
      <p>По запросу {`"${value}"`} рецептов нет. Проверьте написание или попробуйте другое название</p>
      <div className={cls.btnWrapper}>
        <Button handler={handleClear}>Сбросить поиск</Button>
      </div>
    </div>
  );
}