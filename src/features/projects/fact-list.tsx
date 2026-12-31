export function FactList({ facts, className = "" }: { facts: ReadonlyArray<[string, string]>; className?: string }) {
  return (
    <dl className={`grid grid-cols-[7rem_1fr] ${className}`}>
      {facts.map(([term, value]) => (
        <div key={term} className="col-span-2 grid grid-cols-subgrid border-t border-rule py-2">
          <dt className="text-muted">{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
