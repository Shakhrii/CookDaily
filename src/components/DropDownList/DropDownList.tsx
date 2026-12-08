import cls from './DropDownList.module.css';

type DropDownListProps = {
  value: string;
  values: string[];
  handler: (value: string) => void;
}

export default function DropDownList({ value, values, handler }:DropDownListProps ) {
  return (
    <select className={cls.dropDown} value={value} onChange={ (e) => handler(e.target.value)}>
      {values.map((value) => <option key={value} value={value}>{value}</option>)}
    </select>
  );
}
