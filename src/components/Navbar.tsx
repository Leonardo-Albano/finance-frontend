import { Link, useLocation, useNavigate } from "react-router-dom";
import { User, Tag, DollarSign, BarChart3, Wallet } from "lucide-react";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    {
      path: "/report",
      label: "Dashboard",
      icon: BarChart3,
      color: "hover:text-indigo-600",
    },
    {
      path: "/people",
      label: "Pessoas",
      icon: User,
      color: "hover:text-blue-600",
    },
    {
      path: "/categories",
      label: "Categorias",
      icon: Tag,
      color: "hover:text-emerald-600",
    },
    {
      path: "/transactions",
      label: "Transações",
      icon: DollarSign,
      color: "hover:text-amber-600",
    },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-18 py-4">
          {/* Título com Animação Lenta e Cor Roxo-Preto */}
          <div
            onClick={() => navigate("/report")}
            className="flex items-center gap-2 group cursor-default transition-all duration-500 ease-in-out hover:scale-[1.02]"
          >
            <div className="bg-[#1e1b4b] p-2 rounded-lg group-hover:shadow-[0_0_12px_rgba(30,27,75,0.3)] transition-all duration-500">
              <Wallet className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800 group-hover:text-[#1e1b4b] transition-colors duration-500">
              Finance Project
            </span>
          </div>

          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? "bg-slate-100 text-[#1e1b4b]"
                    : `text-slate-600 ${item.color}`
                }`}
              >
                <item.icon size={18} />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
