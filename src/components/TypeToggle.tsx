import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";

interface TypeToggleProps {
  value: number; // 1: Receita, 0: Despesa, 2: Ambos
  onChange: (value: number) => void;
  label?: string;
}

export function TypeToggle({
  value,
  onChange,
  label = "Tipo de Lançamento",
}: TypeToggleProps) {
  // Cálculo da posição da barra (0%, 33.33% ou 66.66%)
  const getLeftPosition = () => {
    if (value === 1) return "left-1"; // Receita
    if (value === 2) return "left-[calc(33.33%+2px)]"; // Ambos
    return "left-[calc(66.66%+2px)]"; // Despesa
  };

  return (
    <div className="flex flex-col">
      <label className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-wider">
        {label}
      </label>
      <div className="relative bg-slate-100 p-1 rounded-xl flex w-full border border-slate-200 shadow-inner h-46px">
        {/* Barra Deslizante Animada */}
        <div
          className={`absolute top-1 bottom-1 w-[calc(33.33%-4px)] bg-white rounded-lg shadow-sm transition-all duration-300 ease-out z-0 ${getLeftPosition()}`}
        />

        <button
          type="button"
          onClick={() => onChange(1)}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 text-[13px] font-bold transition-colors ${
            value === 1 ? "text-emerald-600" : "text-slate-500"
          }`}
        >
          <TrendingUp size={14} /> Receita
        </button>

        <button
          type="button"
          onClick={() => onChange(2)}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 text-[13px] font-bold transition-colors ${
            value === 2 ? "text-indigo-600" : "text-slate-500"
          }`}
        >
          <RefreshCw size={14} /> Ambos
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
