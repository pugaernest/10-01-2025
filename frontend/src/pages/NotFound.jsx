import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center">
      <div className="text-7xl font-extrabold text-gradient-blue mb-4">404</div>
      <h1 className="text-2xl font-bold text-slate-900 mb-3">Pagină inexistentă</h1>
      <p className="text-slate-600 mb-8">Lecția pe care o cauți nu există sau a fost mutată.</p>
      <Link to="/" data-testid="back-home-btn">
        <Button className="rounded-full bg-blue-600 hover:bg-blue-700">Înapoi acasă</Button>
      </Link>
    </div>
  );
}
