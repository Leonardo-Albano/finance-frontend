import { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { transactionService } from "../services/transactionService";
import { personService } from "../services/personService";
import { categoryService } from "../services/categoryService";
import { TransactionTypeToggle } from "../components/TransactionTypeToggle";
import type { Person, Category, Transaction, TransactionInput } from "../types";
import {
  Plus,
  DollarSign,
  Calendar,
  User,
  Tag,
  Info,
  ChevronDown,
  Trash2,
  Edit2,
  X,
  Check,
} from "lucide-react";

export function TransactionsPage() {
  const location = useLocation();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState<TransactionInput>({
    description: "",
    value: 0,
    date: new Date().toISOString().split("T")[0],
    type:
      location.state?.defaultType !== undefined
        ? location.state.defaultType
        : 0,
    personId: 0,
    categoryId: 0,
  });

  const isMinor = useCallback(
    (id: number) => {
      const person = people.find((p) => p.id === id);
      return person ? person.age < 18 : false;
    },
    [people],
  );

  const loadInitialData = useCallback(async () => {
    try {
      const [tData, pData, cData] = await Promise.all([
        transactionService.getAll(),
        personService.getAll(),
        categoryService.getAll(),
      ]);
      setTransactions(tData);
      setPeople(pData);
      setAllCategories(cData);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  useEffect(() => {
    if (location.state?.defaultType !== undefined && !editingId) {
      setFormData((prev) => ({ ...prev, type: location.state.defaultType }));
    }
  }, [location.state, editingId]);

  useEffect(() => {
    if (isMinor(formData.personId) && formData.type === 1) {
      setFormData((prev) => ({ ...prev, type: 0 }));
    }
  }, [formData.personId, formData.type, isMinor]);

  useEffect(() => {
    const filtered = allCategories.filter(
      (cat) => cat.purpose === formData.type || cat.purpose === 2,
    );
    setFilteredCategories(filtered);

    if (!filtered.find((c) => c.id === formData.categoryId) && !editingId) {
      setFormData((prev) => ({ ...prev, categoryId: 0 }));
    }
  }, [formData.type, allCategories, editingId, formData.categoryId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.personId === 0 || formData.categoryId === 0)
      return alert("Selecione os campos obrigatórios.");

    try {
      if (editingId) {
        await transactionService.update(editingId, formData);
      } else {
        await transactionService.create(formData);
      }
      resetForm();
      loadInitialData();
    } catch (error) {
      alert("Erro ao processar a transação.");
    }
  };

  const resetForm = () => {
    setFormData({
      description: "",
      value: 0,
      date: new Date().toISOString().split("T")[0],
      type: 0,
      personId: 0,
      categoryId: 0,
    });
    setEditingId(null);
  };

  const handleEdit = (t: Transaction) => {
    setEditingId(t.id);
    setFormData({
      description: t.description,
      value: t.value,
      date: new Date(t.date).toISOString().split("T")[0],
      type: t.type === "Income" ? 1 : 0,
      personId: t.personId,
      categoryId: t.categoryId,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Deseja realmente excluir esta transação?")) {
      try {
        await transactionService.delete(id);
        loadInitialData();
      } catch (error) {
        alert("Erro ao excluir transação.");
      }
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
            <DollarSign size={24} />
          </div>
          {editingId ? "Editar Lançamento" : "Transações"}
        </h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className={`card p-6 mb-8 border-t-4 shadow-lg transition-all ${
          editingId
            ? "border-t-[#1e1b4b] bg-indigo-50/20"
            : "border-t-amber-500"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative">
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-wider">
              Descrição
            </label>
            <div className="relative">
              <Info
                className="absolute left-3 top-3.5 text-slate-400"
                size={18}
              />
              <input
                type="text"
                value={formData.description}
                className="input-field pl-10"
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-wider">
              Valor (R$)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.value === 0 ? "" : formData.value}
              placeholder="0.00"
              className="input-field font-bold text-indigo-600"
              onFocus={(e) => formData.value === 0 && (e.target.value = "")}
              onBlur={(e) =>
                e.target.value === "" && setFormData({ ...formData, value: 0 })
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  value: e.target.value === "" ? 0 : Number(e.target.value),
                })
              }
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-wider">
              Data
            </label>
            <div className="relative">
              <Calendar
                className="absolute left-3 top-3.5 text-slate-400 pointer-events-none"
                size={18}
              />
              <input
                type="date"
                className="input-field pl-10 cursor-pointer"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                required
              />
            </div>
          </div>

          <TransactionTypeToggle
            value={formData.type}
            onChange={(val) => setFormData({ ...formData, type: val })}
            disabled={isMinor(formData.personId)}
          />

          <div className="relative">
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-wider">
              Pessoa
            </label>
            <div className="relative">
              <User
                className="absolute left-3 top-3.5 text-slate-400 pointer-events-none"
                size={18}
              />
              <select
                className="input-field pl-10 appearance-none cursor-pointer"
                value={formData.personId}
                onChange={(e) =>
                  setFormData({ ...formData, personId: Number(e.target.value) })
                }
                required
              >
                <option value={0}>Selecione...</option>
                {people.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-3 top-3.5 text-slate-400"
                size={16}
              />
            </div>
          </div>

          <div className="relative">
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block tracking-wider">
              Categoria
            </label>
            <div className="relative">
              <Tag
                className="absolute left-3 top-3.5 text-slate-400 pointer-events-none"
                size={18}
              />
              <select
                className="input-field pl-10 appearance-none cursor-pointer"
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    categoryId: Number(e.target.value),
                  })
                }
                required
              >
                <option value={0}>Selecione...</option>
                {filteredCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.description}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-3 top-3.5 text-slate-400"
                size={16}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            type="submit"
            className="btn-primary flex-1 py-3.5 shadow-md transition-all"
          >
            {editingId ? <Check size={20} /> : <Plus size={20} />}
            {editingId ? "Confirmar Edição" : "Registrar Movimentação"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-3.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-white transition-all flex items-center gap-2 font-semibold"
            >
              <X size={20} /> Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="card shadow-md overflow-hidden">
        <table className="table-container">
          <thead>
            <tr>
              <th className="table-header">Descrição / Detalhes</th>
              <th className="table-header text-center">Valor</th>
              <th className="table-header text-right">Data / Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <tr key={t.id} className="table-row">
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-slate-800">
                    {t.description}
                  </div>
                  <div className="text-xs text-indigo-500 font-medium">
                    {t.categoryDescription} • {t.personName}
                  </div>
                </td>
                <td
                  className={`px-6 py-4 text-center text-sm font-bold ${t.type === "Income" ? "text-emerald-600" : "text-rose-600"}`}
                >
                  {t.type === "Income" ? "+" : "-"} R$ {t.value.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-sm text-slate-500 font-mono mb-2">
                    {new Date(t.date).toLocaleDateString("pt-BR")}
                  </div>
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => handleEdit(t)}
                      className="text-slate-400 hover:text-[#1e1b4b] transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
