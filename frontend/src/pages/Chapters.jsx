import { motion } from "framer-motion";
import ChapterCard from "@/components/ChapterCard";
import { chapters } from "@/data/chapters";
import { Sigma, Beaker } from "lucide-react";

export default function Chapters() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-600">
          Capitole · Clasa XI
        </span>
        <h1 className="mt-2 text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Alege un capitol și începe
        </h1>
        <p className="mt-3 text-slate-600 max-w-2xl text-lg">
          Cinci capitole esențiale pentru fizica de clasa a 11-a, organizate pe
          subiecte cu teorie, formule, experimente și teste.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {chapters.map((c, i) => (
          <ChapterCard key={c.slug} chapter={c} index={i} />
        ))}
      </div>

      {/* Formule */}
      <section id="formule" className="scroll-mt-24 mb-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Sigma className="w-5 h-5" />
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Formule importante
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {chapters.flatMap((c) =>
            c.formulas.slice(0, 2).map((f, idx) => (
              <div
                key={`${c.slug}-${idx}`}
                className="bg-slate-50 border-l-4 border-blue-600 rounded-r-2xl p-5"
                data-testid={`global-formula-${c.slug}-${idx}`}
              >
                <div className="text-[11px] uppercase tracking-widest font-semibold text-cyan-700 mb-2">
                  {c.title}
                </div>
                <div className="font-mono text-lg text-blue-700">{f.tex}</div>
                <div className="text-sm text-slate-500 mt-1">{f.note}</div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Experimente */}
      <section id="experimente" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
            <Beaker className="w-5 h-5" />
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Experimente & aplicații
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {chapters.flatMap((c) =>
            c.experiments.slice(0, 1).map((e, idx) => (
              <div
                key={`${c.slug}-exp-${idx}`}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow"
                data-testid={`global-experiment-${c.slug}-${idx}`}
              >
                <div className="text-[11px] uppercase tracking-widest font-semibold text-blue-700 mb-2">
                  {c.title}
                </div>
                <div className="font-bold text-slate-900 mb-2">{e.title}</div>
                <div className="text-sm text-slate-600 leading-relaxed">{e.text}</div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
