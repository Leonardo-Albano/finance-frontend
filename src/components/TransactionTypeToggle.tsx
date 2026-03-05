import { TrendingUp, TrendingDown } from "lucide-react";

interface TransactionTypeToggleProps {
  value: number; // 1: Receita, 0: Despesa
  onChange: (value: number) => void;
  label?: string;
  disabled?: boolean;
}

export function TransactionTypeToggle({
  value,
  onChange,
  label = "Tipo de Lançamento",
  disabled,
}: TransactionTypeToggleProps) {
  return (
    <div className="flex flex-col">
      <label className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-wider">
        {label}
      </label>
      <div
        className={`relative bg-slate-100 p-1 rounded-xl flex w-full border border-slate-200 shadow-inner h-46px ${disabled ? "opacity-85" : ""}`}
      >
        <div
          className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-lg shadow-sm transition-all duration-300 ease-out z-0 ${
            value === 1 ? "left-1" : "left-[calc(50%+2px)]"
          }`}
        />

        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange(1)}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 text-[13px] font-bold transition-colors ${
            value === 1 ? "text-emerald-600" : "text-slate-500"
          } ${disabled ? "cursor-not-allowed" : ""}`}
        >
          <TrendingUp size={14} /> Receita
        </button>

        <button
          type="button"
          onClick={() => onChange(0)}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 text-[13px] font-bold transition-colors ${
            value === 0 ? "text-rose-600" : "text-slate-500"
          }`}
        >
          <TrendingDown size={14} /> Despesa
        </button>
      </div>
    </div>
  );
}
