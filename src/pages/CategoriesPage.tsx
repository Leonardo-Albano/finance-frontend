import { useEffect, useState } from "react";
import { categoryService } from "../services/categoryService";
import { TypeToggle } from "../components/TypeToggle";
import type { Category, CategoryPurposeType } from "../types";
import { Plus, Tag, Trash2, Edit2, X, Check } from "lucide-react";

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [description, setDescription] = useState("");
  const [purpose, setPurpose] = useState<number>(1);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) return;

    const payload = {
      description,
      purpose: purpose as unknown as CategoryPurposeType,
    };

    try {
      if (editingId) {
        await categoryService.update(editingId, payload);
        setEditingId(null);
      } else {
        await categoryService.create(payload);
      }
      setDescription("");
      setPurpose(1);
      loadCategories();
    } catch (error) {
      alert("Erro ao processar categoria.");
    }
  };

  const handleEdit = (cat: Category) => {
    setEditingId(cat.id);
    setDescription(cat.description);
    setPurpose(cat.purpose);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Excluir esta categoria?")) {
      try {
        await categoryService.delete(id);
        loadCategories();
      } catch (error) {
        alert("Erro ao excluir.");
      }
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
            <Tag size={24} />
          </div>
          Categorias
        </h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className="card p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-end border-t-4 border-t-emerald-500 shadow-md"
      >
        <div className="md:col-span-1">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Descrição
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-field"
            placeholder="Ex: Alimentação"
            required
          />
        </div>

        <TypeToggle value={purpose} onChange={setPurpose} label="Finalidade" />

        <div className="flex gap-2">
          <button type="submit" className="btn-primary flex-1 h-46px">
            {editingId ? <Check size={18} /> : <Plus size={18} />}
            {editingId ? "Salvar" : "Adicionar"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 h-46px"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </form>

      <div className="card shadow-sm">
        <table className="table-container">
          <thead>
            <tr>
              <th className="table-header">Descrição</th>
              <th className="table-header">Finalidade</th>
              <th className="table-header text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories.map((cat) => (
              <tr key={cat.id} className="table-row">
                <td className="px-6 py-4 text-sm font-medium text-slate-700">
                  {cat.description}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      cat.purpose === 1
                        ? "bg-emerald-50 text-emerald-700"
                        : cat.purpose === 2
                          ? "bg-indigo-50 text-indigo-700"
                          : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {cat.purpose === 1
                      ? "Receita"
                      : cat.purpose === 2
                        ? "Ambas"
                        : "Despesa"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-3">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id)}
                    className="text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
