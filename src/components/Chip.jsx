const SIZES = { md: 'min-h-14 text-xl', sm: 'min-h-11 text-base' };

// Selectable pill. sm still clears a 44px tap target.
export default function Chip({ selected, onClick, children, size = 'md', className = '', ...rest }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick} {...rest}
      className={`${SIZES[size]} rounded-full px-4 font-display font-medium tabular-nums transition-colors ${
        selected ? 'bg-chip text-chip-ink' : 'bg-fill text-ink hover:bg-fill-hover'} ${className}`}>
      {children}
    </button>
  );
}
