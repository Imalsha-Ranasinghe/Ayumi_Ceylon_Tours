import { MONTHS } from "@/lib/data";

/** Twelve small cells showing which months have the best weather for a place. */
export function MonthBar({ months, size = "sm" }: { months: number[]; size?: "sm" | "lg" }) {
  const label = `Best months: ${months.map((m) => MONTHS[m - 1]).join(", ")}`;
  return (
    <div className="grid grid-cols-12 gap-0.5" role="img" aria-label={label} title={label}>
      {MONTHS.map((name, i) => {
        const good = months.includes(i + 1);
        return (
          <div key={name} className="flex flex-col items-center gap-1">
            <span className={`w-full rounded-sm ${size === "lg" ? "h-3" : "h-1.5"} ${good ? "bg-red" : "bg-ink/10"}`} />
            {size === "lg" && <span className={`text-[10px] font-bold ${good ? "text-ink" : "text-ink/40"}`}>{name[0]}</span>}
          </div>
        );
      })}
    </div>
  );
}
