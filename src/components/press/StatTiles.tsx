export function StatTiles({ stats, className = "grid-cols-2" }: { stats: { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={`grid gap-4 m-0 ${className}`}>
      {stats.map((s) => (
        <div key={s.value} className="flex flex-col-reverse justify-end gap-1 rounded-[var(--radius-asp-lg)] border border-gray-200 bg-white p-5">
          <dt className="text-sm leading-snug text-gray-600">{s.label}</dt>
          <dd className="m-0 font-black text-3xl md:text-4xl text-asp-blue">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
