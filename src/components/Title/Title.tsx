import cls from './Title.module.css';

type TitleProps = {
  title: string;
  count: number;
}

export default function Title({ title, count }: TitleProps) {
  return (
    <div className={cls.titleWrapper}>
      <h1 className={cls.title}>{title}</h1>
      <span className={cls.count}>{count}</span>
    </div>
  );
}
