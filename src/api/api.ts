import axios from 'axios';

/**
 * Configuração centralizada do Axios.
 * Define a URL base para todas as chamadas da API do .NET.
 */
const api = axios.create({
  // Importante: Verifique qual porta o seu back-end está usando (ex: 5000, 7225, 7000)
  baseURL: 'https://localhost:7225/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;