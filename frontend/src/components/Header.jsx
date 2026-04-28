import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Atom, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { to: "/", label: "Acasă", end: true },
  { to: "/capitole", label: "Capitole" },
  { to: "/capitole#formule", label: "Formule" },
  { to: "/capitole#experimente", label: "Experimente" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm"
          : "bg-white/60 backdrop-blur-md border-b border-transparent"
      }`}
      data-testid="site-header"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 group"
          data-testid="logo-link"
        >
          <span className="relative inline-flex w-10 h-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md group-hover:shadow-cyan-300 transition-all">
            <Atom className="w-5 h-5" />
            <span className="absolute -inset-1 rounded-xl bg-cyan-400/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
          <div className="leading-tight">
            <div className="font-extrabold text-lg tracking-tight text-slate-900">
              FiziMate
            </div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-cyan-600 font-semibold">
              Fizică · Clasa XI
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-blue-700 bg-blue-50"
                    : "text-slate-600 hover:text-blue-700 hover:bg-slate-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/capitole" data-testid="cta-start-learning">
            <Button className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 shadow-md hover:shadow-lg transition-all">
              Începe să înveți
            </Button>
          </Link>
        </div>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                data-testid="mobile-menu-trigger"
                className="rounded-full"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <div className="flex flex-col gap-2 mt-6">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.end}
                    data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                        isActive
                          ? "text-blue-700 bg-blue-50"
                          : "text-slate-700 hover:bg-slate-100"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <Link to="/capitole" className="mt-3" data-testid="mobile-cta">
                  <Button className="w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    Începe să înveți
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
