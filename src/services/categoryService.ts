import api from "../api/api";
import type { Category } from "../types";

export const categoryService = {
  getAll: async () => {
    const response = await api.get<Category[]>("/Categories");
    return response.data;
  },

  create: async (category: Omit<Category, "id">) => {
    const response = await api.post<Category>("/Categories", category);
    return response.data;
  },

  update: async (id: number, category: Omit<Category, "id">) => {
    const response = await api.put(`/Categories/${id}`, category);
    return response.data;
  },

  delete: async (id: number) => {
    await api.delete(`/Categories/${id}`);
  },
};
