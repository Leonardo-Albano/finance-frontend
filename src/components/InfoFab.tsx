import { useState } from "react";
import {
  Info,
  Github,
  Linkedin,
  X,
  Briefcase,
} from "lucide-react";

export function InfoFab() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-100">
      {/* Modal de Informações */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-lg">
                Leonardo Henrique Albano
              </h3>
              <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">
                Desenvolvedor .NET
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Briefcase size={18} className="text-slate-400" />
              <span>Bacharel em Ciência da Computação</span>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <a
                href="https://github.com/Leonardo-Albano"
                target="_blank"
                className="flex items-center justify-center gap-2 p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-sm font-bold text-slate-700"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/leonardoalbano132224"
                target="_blank"
                className="flex items-center justify-center gap-2 p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-sm font-bold text-blue-700"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Botão Principal */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-lg transition-all duration-300 ${
          isOpen
            ? "bg-slate-800 rotate-90"
            : "bg-indigo-600 hover:bg-indigo-700 hover:scale-110"
        } text-white`}
      >
        {isOpen ? <X size={24} /> : <Info size={24} />}
      </button>
    </div>
  );
}
