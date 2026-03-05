import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { transactionService } from "../services/transactionService";
import { personService } from "../services/personService";
import type { PersonReport, Person } from "../types";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Wallet,
  Users,
} from "lucide-react";

export function ReportPage() {
  const navigate = useNavigate();
  const [allReports, setAllReports] = useState<PersonReport[]>([]);
  const [filteredReports, setFilteredReports] = useState<PersonReport[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [selectedPerson, setSelectedPerson] = useState<number | "all">("all");

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (selectedPerson === "all") {
      setFilteredReports(allReports);
    } else {
      const filtered = allReports.filter((r) => r.personId === selectedPerson);
      setFilteredReports(filtered);
    }
  }, [selectedPerson, allReports]);

  const loadInitialData = async () => {
    try {
      const [rData, pData] = await Promise.all([
        transactionService.getReport(),
        personService.getAll(),
      ]);
      setAllReports(rData);
      setPeople(pData);
    } catch (error) {
      console.error(error);
    }
  };

  const totals = filteredReports.reduce(
    (acc, curr) => ({
      income: acc.income + curr.totalIncome,
      expense: acc.expense + curr.totalExpense,
      balance: acc.balance + curr.balance,
    }),
    { income: 0, expense: 0, balance: 0 },
  );

  const CardIcon = ({ icon: Icon, colorClass, onClick, type }: any) => {
    const getIconAnimation = () => {
      if (type === "income") return "group-hover:-rotate-12";
      if (type === "wallet") return "group-hover:scale-125";
      return "group-hover:rotate-12";
    };

    return (
      <button
        onClick={onClick}
        className={`p-3 rounded-xl ${colorClass} transition-all hover:scale-110 active:scale-95 shadow-sm group`}
      >
        <Icon
          size={24}
          className={`transition-transform duration-300 ${getIconAnimation()}`}
        />
      </button>
    );
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
              <BarChart3 size={24} />
            </div>
            Resumo Financeiro
          </h1>
          <p className="text-slate-500 mt-1">
            Dados filtrados localmente para análise rápida.
          </p>
        </div>

        <div className="relative min-w-240px">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <Users size={18} />
          </div>
          <select
            className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-10 py-2.5 text-sm font-semibold text-slate-700 shadow-sm appearance-none focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
            value={selectedPerson}
            onChange={(e) =>
              setSelectedPerson(
                e.target.value === "all" ? "all" : Number(e.target.value),
              )
            }
          >
            <option value="all">Todas as Pessoas</option>
            {people.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 border-t-4 border-t-emerald-500 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Receitas
            </p>
            <p className="text-3xl font-bold text-slate-800 mt-1">
              R$ {totals.income.toFixed(2)}
            </p>
          </div>
          <CardIcon
            type="income"
            icon={TrendingUp}
            colorClass="bg-emerald-50 text-emerald-600"
            onClick={() =>
              navigate("/transactions", { state: { defaultType: 1 } })
            }
          />
        </div>

        <div className="card p-6 border-t-4 border-t-rose-500 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Despesas
            </p>
            <p className="text-3xl font-bold text-slate-800 mt-1">
              R$ {totals.expense.toFixed(2)}
            </p>
          </div>
          <CardIcon
            type="expense"
            icon={TrendingDown}
            colorClass="bg-rose-50 text-rose-600"
            onClick={() =>
              navigate("/transactions", { state: { defaultType: 0 } })
            }
          />
        </div>

        <div className="card p-6 border-t-4 border-t-indigo-500 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Saldo Geral
            </p>
            <p
              className={`text-3xl font-bold mt-1 ${totals.balance >= 0 ? "text-slate-800" : "text-rose-600"}`}
            >
              R$ {totals.balance.toFixed(2)}
            </p>
          </div>
          <CardIcon
            type="wallet"
            icon={Wallet}
            colorClass="bg-indigo-50 text-indigo-600"
            onClick={() => navigate("/transactions")}
          />
        </div>
      </div>

      <div className="card shadow-sm overflow-hidden">
        <table className="table-container">
          <thead>
            <tr>
              <th className="table-header">Pessoa</th>
              <th className="table-header">Receitas</th>
              <th className="table-header">Despesas</th>
              <th className="table-header text-right">Saldo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredReports.map((r) => (
              <tr key={r.personId} className="table-row">
                <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                  {r.personName}
                </td>
                <td className="px-6 py-4 text-sm text-emerald-600 font-medium">
                  R$ {r.totalIncome.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-sm text-rose-600 font-medium">
                  R$ {r.totalExpense.toFixed(2)}
                </td>
                <td
                  className={`px-6 py-4 text-sm text-right font-bold ${r.balance >= 0 ? "text-emerald-700" : "text-rose-700"}`}
                >
                  R$ {r.balance.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
