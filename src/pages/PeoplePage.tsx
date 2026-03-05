import { useEffect, useState } from 'react';
import { personService } from '../services/personService';
import type { Person } from '../types';
import { Plus, Trash2, User } from 'lucide-react';

export function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(0);

  // Equivalente ao OnInitializedAsync do Blazor ou carregar dados no início
  useEffect(() => {
    loadPeople();
  }, []);

  const loadPeople = async () => {
    try {
      const data = await personService.getAll();
      setPeople(data);
    } catch (error) {
      alert('Erro ao carregar pessoas. Verifique se o Back-end está rodando.');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || age < 0) return;

    try {
      await personService.create({ name, age });
      setName('');
      setAge(0);
      loadPeople(); // Atualiza a lista após criar
    } catch (error) {
      alert('Erro ao criar pessoa.');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Ao excluir esta pessoa, todas as suas transações serão apagadas. Deseja continuar?')) {
      await personService.delete(id);
      loadPeople();
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <User className="text-blue-600" /> Cadastro de Pessoas
      </h1>

      {/* Formulário de Cadastro */}
      <form onSubmit={handleCreate} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nome</label>
          <input
            type="text"
            maxLength={200}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
            placeholder="Ex: João Silva"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Idade</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
            min="0"
            required
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors"
          >
            <Plus size={20} /> Adicionar
          </button>
        </div>
      </form>

      {/* Listagem */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Idade</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {people.map((person) => (
              <tr key={person.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900">{person.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{person.age} anos</td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleDelete(person.id)}
                    className="text-red-600 hover:text-red-900 transition-colors"
                    title="Excluir pessoa"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {people.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
                  Nenhuma pessoa cadastrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}