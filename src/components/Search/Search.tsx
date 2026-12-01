import { useEffect, useState } from 'react';
import cls from './Search.module.css';

type SearchProps = {
  value: String;
  handleSearch: (value: String) => void;
}

export default function Search({ value, handleSearch }: SearchProps) {
  const [text, setText] = useState(value);
  
  useEffect(() => {
    const id = setTimeout(() => {
      const next = text.trim();
      if (next !== value) handleSearch(next);
    }, 1000);
    return () => clearTimeout(id);
  }, [text, handleSearch]);


  return <input type="" placeholder="поиск по названию" className={cls.searchField} onChange={(e) => setText(e.target.value)}></input>
}