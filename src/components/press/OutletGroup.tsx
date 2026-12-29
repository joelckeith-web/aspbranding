import type { PressOutlet } from "@/data/press";

export function OutletGroup({ label, outlets, more }: { label: string; outlets: PressOutlet[]; more?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-gray-500 m-0">{label}</p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 list-none p-0 m-0">
        {outlets.map((o) => (
          <li key={o.name}>
            <a href={o.href} target="_blank" rel="noopener" className="font-semibold text-[15px] text-asp-blue hover:text-asp-purple">
              {o.name}
            </a>
          </li>
        ))}
      </ul>
      {more && <p className="text-sm text-gray-500 m-0">{more}</p>}
    </div>
  );
}
