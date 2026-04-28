import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  BookOpen,
  Sigma,
  Beaker,
  Brain,
  CheckCircle2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getChapter, chapters } from "@/data/chapters";
import { chapterIcon } from "@/lib/icons";
import { markCompleted, isCompleted, getScore } from "@/lib/progress";
import { toast } from "sonner";
import NotFound from "@/pages/NotFound";

export default function ChapterDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const chapter = getChapter(slug);
  const [openSummary, setOpenSummary] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(null);

  useEffect(() => {
    if (!chapter) return;
    setCompleted(isCompleted(chapter.slug));
    setScore(getScore(chapter.slug));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [chapter, slug]);

  if (!chapter) return <NotFound />;

  const Icon = chapterIcon(chapter.iconName);
  const idx = chapters.findIndex((c) => c.slug === slug);
  const next = chapters[idx + 1];
  const prev = chapters[idx - 1];

  const handleMarkRead = () => {
    markCompleted(chapter.slug);
    setCompleted(true);
    toast.success("Lecție marcată ca studiată!", {
      description: "Continuă cu quiz-ul ca să-ți verifici înțelegerea.",
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
      {/* Breadcrumb */}
      <Link
        to="/capitole"
        className="inline-flex items-center text-sm text-slate-500 hover:text-blue-700 mb-6"
        data-testid="back-to-chapters"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Toate capitolele
      </Link>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid lg:grid-cols-12 gap-8 items-center mb-12"
      >
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-4">
            <span
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${chapter.color} text-white flex items-center justify-center shadow-md`}
            >
              <Icon className="w-6 h-6" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
              Capitol · Clasa XI
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {chapter.title}
          </h1>
          <p className="mt-4 text-slate-600 text-lg leading-relaxed max-w-2xl">
            {chapter.short}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => setOpenSummary(true)}
              data-testid="learn-quick-button"
              variant="outline"
              className="rounded-full border-2 border-cyan-500 text-cyan-700 hover:bg-cyan-500 hover:text-white font-semibold px-6 py-5 shadow-[0_0_14px_rgba(6,182,212,0.3)] hover:shadow-[0_0_24px_rgba(6,182,212,0.6)] transition-all bg-transparent"
            >
              <Lightbulb className="mr-2 w-4 h-4" /> Învață rapid · Rezumat
            </Button>
            <Link to={`/quiz/${chapter.slug}`} data-testid="goto-quiz-button">
              <Button className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-5 shadow-lg">
                <Brain className="mr-2 w-4 h-4" /> Începe quiz-ul
              </Button>
            </Link>
            {!completed ? (
              <Button
                variant="ghost"
                onClick={handleMarkRead}
                className="rounded-full font-semibold text-slate-700 hover:bg-slate-100 px-5 py-5"
                data-testid="mark-complete-button"
              >
                <CheckCircle2 className="mr-2 w-4 h-4" /> Marchează ca studiat
              </Button>
            ) : (
              <span
                className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold"
                data-testid="completed-indicator"
              >
                <CheckCircle2 className="w-4 h-4 mr-1.5" /> Studiat
              </span>
            )}
          </div>
          {score && (
            <div className="mt-4 text-sm text-slate-600">
              Cel mai bun scor:{" "}
              <span className="font-mono font-semibold text-cyan-700">
                {score.score}/{score.total}
              </span>
            </div>
          )}
        </div>
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-200/50 to-cyan-200/50 rounded-3xl blur-2xl" />
            <img
              src={chapter.image}
              alt={chapter.title}
              className="relative rounded-3xl object-cover w-full h-72 md:h-80 border border-slate-200 shadow-xl"
            />
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs defaultValue="theory" className="w-full" data-testid="chapter-tabs">
        <TabsList className="bg-slate-100 rounded-full p-1 h-auto mb-8 inline-flex flex-wrap gap-1">
          <TabsTrigger
            value="theory"
            data-testid="tab-theory"
            className="rounded-full px-5 py-2 data-[state=active]:bg-white data-[state=active]:shadow-md font-semibold"
          >
            <BookOpen className="w-4 h-4 mr-2" /> Teorie
          </TabsTrigger>
          <TabsTrigger
            value="formulas"
            data-testid="tab-formulas"
            className="rounded-full px-5 py-2 data-[state=active]:bg-white data-[state=active]:shadow-md font-semibold"
          >
            <Sigma className="w-4 h-4 mr-2" /> Formule
          </TabsTrigger>
          <TabsTrigger
            value="experiments"
            data-testid="tab-experiments"
            className="rounded-full px-5 py-2 data-[state=active]:bg-white data-[state=active]:shadow-md font-semibold"
          >
            <Beaker className="w-4 h-4 mr-2" /> Experimente
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theory" className="mt-0">
          <div className="space-y-6">
            {chapter.theory.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-md transition-shadow"
                data-testid={`theory-block-${i}`}
              >
                <h3 className="font-bold text-slate-900 text-lg mb-3">
                  {t.heading}
                </h3>
                <p className="text-slate-600 leading-relaxed">{t.body}</p>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="formulas" className="mt-0">
          <div className="grid md:grid-cols-2 gap-4">
            {chapter.formulas.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-slate-50 border-l-4 border-blue-600 rounded-r-2xl p-6"
                data-testid={`formula-${i}`}
              >
                <div className="font-mono text-xl text-blue-700 break-words">
                  {f.tex}
                </div>
                <div className="text-sm text-slate-500 mt-2">{f.note}</div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="experiments" className="mt-0">
          <div className="grid md:grid-cols-2 gap-5">
            {chapter.experiments.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow"
                data-testid={`experiment-${i}`}
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center mb-4">
                  <Beaker className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{e.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{e.text}</p>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Navigation between chapters */}
      <div className="mt-16 grid sm:grid-cols-2 gap-4">
        {prev ? (
          <Link
            to={`/capitol/${prev.slug}`}
            data-testid="prev-chapter"
            className="group rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition-all bg-white"
          >
            <div className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
              <ArrowLeft className="w-3 h-3 mr-1" /> Capitolul anterior
            </div>
            <div className="font-bold text-slate-900 group-hover:text-blue-700">
              {prev.title}
            </div>
          </Link>
        ) : <div />}
        {next ? (
          <Link
            to={`/capitol/${next.slug}`}
            data-testid="next-chapter"
            className="group rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition-all bg-white sm:text-right"
          >
            <div className="flex items-center sm:justify-end text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
              Capitolul următor <ArrowRight className="w-3 h-3 ml-1" />
            </div>
            <div className="font-bold text-slate-900 group-hover:text-blue-700">
              {next.title}
            </div>
          </Link>
        ) : <div />}
      </div>

      {/* Summary Sheet */}
      <Sheet open={openSummary} onOpenChange={setOpenSummary}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-lg overflow-y-auto"
          data-testid="summary-sheet"
        >
          <SheetHeader className="text-left">
            <SheetTitle className="flex items-center gap-2 text-2xl">
              <Lightbulb className="w-5 h-5 text-cyan-600" /> Rezumat rapid
            </SheetTitle>
            <SheetDescription>
              {chapter.title} · esențialul în 60 de secunde
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-3">
            {chapter.summary.map((s, i) => (
              <div
                key={i}
                className="flex gap-3 p-4 rounded-xl bg-cyan-50/60 border border-cyan-100"
                data-testid={`summary-item-${i}`}
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-500 text-white font-bold text-xs flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-slate-700 leading-relaxed text-sm">{s}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-2">
              Formule cheie
            </div>
            <div className="space-y-2">
              {chapter.formulas.slice(0, 3).map((f, i) => (
                <div key={i} className="font-mono text-sm text-blue-800">
                  {f.tex} <span className="text-slate-500 font-sans text-xs">— {f.note}</span>
                </div>
              ))}
            </div>
          </div>
          <Button
            className="mt-6 w-full rounded-full bg-blue-600 hover:bg-blue-700"
            onClick={() => {
              setOpenSummary(false);
              navigate(`/quiz/${chapter.slug}`);
            }}
            data-testid="summary-goto-quiz"
          >
            Testează-te acum <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </SheetContent>
      </Sheet>
    </div>
  );
}
