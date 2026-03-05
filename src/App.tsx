import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { PeoplePage } from "./pages/PeoplePage";
import { CategoriesPage } from "./pages/CategoriesPage.tsx";
import { TransactionsPage } from "./pages/TransactionsPage";
import { ReportPage } from "./pages/ReportPage";
import { InfoFab } from "./components/InfoFab.tsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <InfoFab />
        <main>
          <Routes>
            {/* Redireciona a raiz para a página de relatório/dashboard */}
            <Route path="/" element={<Navigate to="/report" />} />

            <Route path="/people" element={<PeoplePage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/report" element={<ReportPage />} />

            {/* Rota para 404 - Not Found */}
            <Route
              path="*"
              element={
                <div className="p-8 text-center">Página não encontrada.</div>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
