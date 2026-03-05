# Finance Front-End Dashboard

### Leonardo Albano

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/leonardoalbano132224/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/Leonardo-Albano)

---

## 📊 Sobre o Projeto

Interface moderna e responsiva desenvolvida em **React 19** para o ecossistema de controle financeiro pessoal. O projeto oferece uma experiência de usuário fluida para gestão de ativos, com validações em tempo real que espelham as regras de negócio do back-end em .NET 8.

## 🛠 Tecnologias Utilizadas

- **Framework:** React 19 (Vite)
- **Estilização:** Tailwind CSS v4
- **Ícones:** Lucide React
- **Navegação:** React Router DOM v7
- **Requisições:** Axios
- **Tipagem:** TypeScript

## 🏗 Decisões de UI/UX e Engenharia

O desenvolvimento priorizou a clareza visual e a eficiência operacional:

- **Design System Customizado:** Implementação de uma paleta "Premium" utilizando roxo profundo (`#1e1b4b`) e transições suaves de 500ms para uma navegação elegante.
- **Componentização Inteligente:** Criação de Toggles deslizantes personalizados (`TransactionTypeToggle`) que substituem selects tradicionais por uma interface tátil e binária.
- **Filtros Reativos de Analytics:** A listagem de categorias é filtrada dinamicamente conforme o tipo de transação selecionado (Receita/Despesa), reduzindo o ruído visual e erros de input.
- **Sincronização de Estado de Navegação:** Uso de `Location State` para permitir que atalhos no Dashboard pré-configurem o formulário de transações.
- **UX de Performance:** Inputs de valor com limpeza automática no foco e restauração de padrão no blur, otimizando a velocidade de preenchimento.

## 🚀 Como Executar

### Pré-requisitos

- Node.js (v18 ou superior)
- Gerenciador de pacotes (NPM ou Yarn)

### Passo a Passo

1. **Clonar o repositório:**

```bash
git clone https://github.com/Leonardo-Albano/finance-frontend.git
```

2. **Instalar dependências:**

```bash
npm install
```

3. **Configurar API:**
   Certifique-se de que o Back-End está rodando em `http://localhost:5000` ou ajuste o arquivo `src/services/api.ts`.

4. **Rodar em modo de desenvolvimento:**

```bash
npm run dev
```

A aplicação estará disponível em: `http://localhost:5173`

5. Caso ainda não possua o código do back-end, clone-o, e siga as instruções contidas no README.md
```
git clone https://github.com/Leonardo-Albano/finance-backend.git
```

Desenvolvido por Leonardo Albano | Bacharel em Ciência da Computação - Universidade Positivo
