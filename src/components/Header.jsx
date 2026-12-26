export default function Header({ right }) {
  return (
    <header>
      <div className="flex items-end justify-between border-b border-rule pb-3">
        <h1 className="text-2xl font-medium leading-none tracking-tight">Woodshed</h1>
        {right}
      </div>
    </header>
  );
}
