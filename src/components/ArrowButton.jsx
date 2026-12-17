import { ArrowIcon } from './icons.jsx';

// 56px hit area around a 44px disc: big enough to hit without looking, small enough that the arrow reads.
export default function ArrowButton({ direction = 'next', label, onClick, disabled, href }) {
  const inner = (
    <span className="grid size-11 place-items-center rounded-full border-[1.5px] border-mid text-ink transition-[transform,background-color] group-hover:bg-fill group-active:scale-95">
      <ArrowIcon direction={direction} className="size-[22px]" />
    </span>
  );
  const cls = 'group grid size-14 shrink-0 place-items-center rounded-full disabled:opacity-40';
  return href
    ? <a href={href} aria-label={label} className={cls}>{inner}</a>
    : <button type="button" aria-label={label} onClick={onClick} disabled={disabled} className={cls}>{inner}</button>;
}
