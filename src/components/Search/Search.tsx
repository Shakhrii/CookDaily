import { SyntheticEvent, useState } from "react";
import cls from "./Search.module.css";

type SearchProps = {
  value: string;
  handleSearch: (value: string) => void;
};

export default function Search({ value, handleSearch }: SearchProps) {
  const [text, setText] = useState(value);

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSearch(text.trim());
  };

  return (
    <form className={cls.search} onSubmit={handleSubmit}>
      <input
        type="search"
        placeholder="поиск по названию"
        value={text}
        className={cls.inputSearch}
        onChange={(e) => setText(e.target.value)}
      />
      { text && <button type="button" className={cls.btnClear} onClick={() => {
        setText('');
      }} /> }
      <button className={cls.btnSearch} />
    </form>
  );
}
