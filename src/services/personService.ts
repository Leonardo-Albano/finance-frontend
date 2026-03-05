import api from '../api/api';
import type { Person } from '../types';

export const personService = {
  // GET: api/People
  getAll: async () => {
    const response = await api.get<Person[]>('/People');
    return response.data;
  },

  // POST: api/People
  create: async (person: Omit<Person, 'id'>) => {
    const response = await api.post<Person>('/People', person);
    return response.data;
  },

  // DELETE: api/People/{id}
  delete: async (id: number) => {
    await api.delete(`/People/${id}`);
  }
};