import { Atom, Github, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/60" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex w-9 h-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
              <Atom className="w-5 h-5" />
            </span>
            <span className="font-extrabold text-lg text-slate-900">FiziMate</span>
          </div>
          <p className="text-slate-600 max-w-md leading-relaxed">
            Platformă educațională modernă pentru fizica de clasa a 11-a.
            Teorie clară, formule organizate și quiz-uri pentru a te pregăti
            de teste cu încredere.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-3">Capitole</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/capitol/teoria-cinetico-moleculara" className="text-slate-600 hover:text-blue-700">Teoria cinetico-moleculară</Link></li>
            <li><Link to="/capitol/termodinamica" className="text-slate-600 hover:text-blue-700">Termodinamică</Link></li>
            <li><Link to="/capitol/stari-de-agregare" className="text-slate-600 hover:text-blue-700">Stări de agregare</Link></li>
            <li><Link to="/capitol/electrostatica" className="text-slate-600 hover:text-blue-700">Electrostatică</Link></li>
            <li><Link to="/capitol/curent-electric" className="text-slate-600 hover:text-blue-700">Curent electric</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> contact@fizimate.ro</li>
            <li className="flex items-center gap-2"><Github className="w-4 h-4" /> @fizimate</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} FiziMate · Construit pentru elevii curioși.
      </div>
    </footer>
  );
}
