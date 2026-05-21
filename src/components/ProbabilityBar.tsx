interface Props {
  probability: number;
}

export function ProbabilityBar({ probability }: Props) {
  const color =
    probability >= 70
      ? "bg-emerald-500"
      : probability >= 40
        ? "bg-amber-500"
        : "bg-rose-500";

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${probability}%` }}
        />
      </div>
      <span className="text-sm font-mono font-semibold text-zinc-100 w-12 text-right">
        {probability}%
      </span>
    </div>
  );
}
