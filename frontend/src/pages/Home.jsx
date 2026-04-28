import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Beaker,
  Brain,
  Lightbulb,
  Atom,
  Gauge,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ChapterCard from "@/components/ChapterCard";
import { chapters } from "@/data/chapters";

const features = [
  {
    icon: BookOpen,
    title: "Teorie pe înțelesul tău",
    text: "Concepte explicate clar, cu exemple din viața reală — fără jargon inutil.",
  },
  {
    icon: Gauge,
    title: "Formule organizate",
    text: "Toate formulele importante grupate pe capitole, ușor de revăzut înainte de teste.",
  },
  {
    icon: Beaker,
    title: "Experimente reale",
    text: "Exemple practice care arată cum se aplică fizica în lumea care te înconjoară.",
  },
  {
    icon: Brain,
    title: "Quiz-uri interactive",
    text: "Verifică-ți cunoștințele și urmărește progresul, capitol cu capitol.",
  },
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/40 to-white" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-20 pb-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <span
                data-testid="hero-pill"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-semibold tracking-wide uppercase"
              >
                <Sparkles className="w-3.5 h-3.5" /> Pregătire pentru clasa a XI-a
              </span>

              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
                Fizica devine{" "}
                <span className="text-gradient-blue">simplă</span>,
                <br className="hidden md:block" /> când o înveți cu ritm.
              </h1>
              <p className="mt-6 text-lg text-slate-600 max-w-2xl leading-relaxed">
                FiziMate este platforma ta de fizică pentru liceu — teorie
                clară, formule la-ndemână, experimente reale și quiz-uri care
                îți arată unde stai. Învață-ți capitolele și pregătește-te de
                teste cu încredere.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/capitole" data-testid="hero-cta-chapters">
                  <Button className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-6 text-base shadow-lg hover:shadow-blue-300 transition-all">
                    Explorează capitolele <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/capitol/teoria-cinetico-moleculara" data-testid="hero-cta-quick">
                  <Button
                    variant="outline"
                    className="rounded-full border-2 border-cyan-500 text-cyan-700 hover:bg-cyan-500 hover:text-white font-semibold px-7 py-6 text-base shadow-[0_0_14px_rgba(6,182,212,0.25)] hover:shadow-[0_0_24px_rgba(6,182,212,0.55)] transition-all bg-transparent"
                  >
                    <Lightbulb className="mr-2 w-4 h-4" /> Învață rapid
                  </Button>
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 max-w-md gap-6">
                <div data-testid="stat-chapters">
                  <div className="text-2xl font-extrabold text-slate-900">5</div>
                  <div className="text-xs text-slate-500 mt-1">Capitole esențiale</div>
                </div>
                <div data-testid="stat-formulas">
                  <div className="text-2xl font-extrabold text-slate-900">25+</div>
                  <div className="text-xs text-slate-500 mt-1">Formule cheie</div>
                </div>
                <div data-testid="stat-quizzes">
                  <div className="text-2xl font-extrabold text-slate-900">20</div>
                  <div className="text-xs text-slate-500 mt-1">Întrebări quiz</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-blue-200/60 to-cyan-200/60 rounded-3xl blur-2xl" />
                <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white">
                  <img
                    src="https://static.prod-images.emergentagent.com/jobs/01d97d56-f43d-4cf9-be92-f049b951c79c/images/3d58bb8b31213e6758c81d6b83c6dac156df522438781204f440fd295c58aba7.png"
                    alt="Concept fizică - teoria cinetico-moleculară"
                    className="w-full h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 bg-white/95 backdrop-blur rounded-2xl p-4 border border-slate-200 shadow-lg">
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center">
                      <Atom className="w-5 h-5" />
                    </span>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-slate-900">
                        Teoria cinetico-moleculară
                      </div>
                      <div className="text-xs text-slate-500">
                        Începe de la fundamente · ~12 min
                      </div>
                    </div>
                    <Link
                      to="/capitol/teoria-cinetico-moleculara"
                      className="text-cyan-600 hover:text-cyan-700"
                      aria-label="Deschide capitolul"
                      data-testid="hero-card-link"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DE CE FIZICA */}
      <section className="py-20 bg-slate-50/60 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-600">
              De ce contează fizica
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Înțelegi cum funcționează lumea —{" "}
              <span className="text-gradient-blue">de la atom la fulger.</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              Frigiderul, telefonul, motorul mașinii, becul — toate funcționează
              datorită legilor fizicii pe care le studiezi în clasa a 11-a.
              Fiecare capitol de aici îți arată legătura clară între teorie și
              viața de zi cu zi.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-cyan-300 hover:shadow-lg transition-all"
                data-testid={`feature-${i}`}
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1.5">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPITOLE */}
      <section className="py-20" id="capitole">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-600">
                Capitole
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Toate temele de fizică, într-un singur loc
              </h2>
            </div>
            <Link to="/capitole" data-testid="see-all-chapters">
              <Button variant="ghost" className="rounded-full text-blue-700 hover:bg-blue-50">
                Vezi toate <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.map((c, i) => (
              <ChapterCard key={c.slug} chapter={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50/40">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-600">
              Cum înveți cu FiziMate
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trei pași simpli, rezultate vizibile
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: "01", title: "Citește teoria", text: "Concepte explicate scurt și clar, cu exemple practice." },
              { n: "02", title: "Învață rapid", text: "Folosește butonul „Rezumat” pentru recapitulare în 2 minute." },
              { n: "03", title: "Testează-te", text: "Fă quiz-ul, vezi explicațiile și urmărește progresul." },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative bg-white rounded-2xl p-8 border border-slate-200 shadow-sm"
                data-testid={`step-${i}`}
              >
                <div className="text-5xl font-extrabold text-gradient-blue leading-none mb-4">
                  {s.n}
                </div>
                <h3 className="font-bold text-slate-900 mb-2 text-lg">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.text}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-cyan-300" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Link to="/capitole" data-testid="bottom-cta">
              <Button className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-6 text-base shadow-lg">
                Începe acum <CheckCircle2 className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
