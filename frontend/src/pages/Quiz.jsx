import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getChapter } from "@/data/chapters";
import { saveScore, getScore, markCompleted } from "@/lib/progress";
import { chapterIcon } from "@/lib/icons";
import NotFound from "@/pages/NotFound";

export default function Quiz() {
  const { slug } = useParams();
  const chapter = getChapter(slug);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setStep(0);
    setSelected(null);
    setRevealed(false);
    setAnswers([]);
    setDone(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const score = useMemo(
    () => answers.filter((a) => a.correct).length,
    [answers]
  );

  if (!chapter) return <NotFound />;
  const Icon = chapterIcon(chapter.iconName);
  const total = chapter.quiz.length;
  const q = chapter.quiz[step];
  const progress = ((step + (revealed ? 1 : 0)) / total) * 100;

  const handleSelect = (i) => {
    if (revealed) return;
    setSelected(i);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    const correct = selected === q.correct;
    setAnswers((p) => [...p, { i: step, selected, correct }]);
    setRevealed(true);
  };

  const handleNext = () => {
    if (step + 1 < total) {
      setStep(step + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      const final = answers.filter((a) => a.correct).length;
      saveScore(chapter.slug, final, total);
      if (final >= Math.ceil(total * 0.6)) {
        markCompleted(chapter.slug);
      }
      setDone(true);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setSelected(null);
    setRevealed(false);
    setAnswers([]);
    setDone(false);
  };

  const best = getScore(chapter.slug);

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-10">
      <Link
        to={`/capitol/${chapter.slug}`}
        className="inline-flex items-center text-sm text-slate-500 hover:text-blue-700 mb-6"
        data-testid="back-to-chapter"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Înapoi la lecție
      </Link>

      <div className="flex items-center gap-3 mb-3">
        <span
          className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${chapter.color} text-white flex items-center justify-center`}
        >
          <Icon className="w-5 h-5" />
        </span>
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
            Quiz
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
            {chapter.title}
          </h1>
        </div>
      </div>

      {!done ? (
        <>
          <div className="mt-6 mb-6">
            <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
              <span data-testid="quiz-step-indicator">
                Întrebarea {step + 1} / {total}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" data-testid="quiz-progress" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm"
            >
              <h2
                className="text-lg md:text-xl font-bold text-slate-900 mb-5"
                data-testid="quiz-question"
              >
                {q.q}
              </h2>
              <div className="space-y-3">
                {q.options.map((opt, i) => {
                  const isSelected = selected === i;
                  const isCorrect = revealed && i === q.correct;
                  const isWrong = revealed && isSelected && i !== q.correct;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      disabled={revealed}
                      data-testid={`quiz-option-${i}`}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                        isCorrect
                          ? "border-emerald-500 bg-emerald-50"
                          : isWrong
                          ? "border-rose-500 bg-rose-50"
                          : isSelected
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                      } ${revealed ? "cursor-default" : "cursor-pointer"}`}
                    >
                      <span
                        className={`flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                          isCorrect
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : isWrong
                            ? "border-rose-500 bg-rose-500 text-white"
                            : isSelected
                            ? "border-blue-500 bg-blue-500 text-white"
                            : "border-slate-300 text-slate-500"
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="flex-1 text-slate-800 font-medium">
                        {opt}
                      </span>
                      {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                      {isWrong && <XCircle className="w-5 h-5 text-rose-500" />}
                    </button>
                  );
                })}
              </div>

              {revealed && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-5 p-4 rounded-xl border-l-4 ${
                    answers[answers.length - 1]?.correct
                      ? "bg-emerald-50 border-emerald-500"
                      : "bg-amber-50 border-amber-500"
                  }`}
                  data-testid="quiz-explanation"
                >
                  <div className="font-bold text-slate-900 text-sm mb-1">
                    {answers[answers.length - 1]?.correct ? "Corect!" : "Mai aproape data viitoare"}
                  </div>
                  <p className="text-sm text-slate-700">{q.explain}</p>
                </motion.div>
              )}

              <div className="mt-6 flex justify-end">
                {!revealed ? (
                  <Button
                    onClick={handleConfirm}
                    disabled={selected === null}
                    data-testid="quiz-confirm"
                    className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6"
                  >
                    Confirmă răspunsul
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    data-testid="quiz-next"
                    className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6"
                  >
                    {step + 1 < total ? "Următoarea" : "Vezi rezultatul"}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl border border-slate-200 p-8 shadow-md text-center"
          data-testid="quiz-result"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-7 h-7" />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
            {score === total
              ? "Perfect! Felicitări!"
              : score >= Math.ceil(total * 0.6)
              ? "Foarte bine!"
              : "Mai antrenează-te puțin"}
          </h2>
          <p className="text-slate-600 mb-6">
            Ai răspuns corect la{" "}
            <span className="font-bold text-blue-700" data-testid="quiz-final-score">
              {score} din {total}
            </span>{" "}
            întrebări.
          </p>
          {best && (
            <div className="text-sm text-slate-500 mb-6">
              Cel mai bun scor:{" "}
              <span className="font-mono font-semibold text-cyan-700">
                {best.score}/{best.total}
              </span>
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={handleRestart}
              variant="outline"
              data-testid="quiz-restart"
              className="rounded-full border-2 border-slate-300 font-semibold"
            >
              <RotateCcw className="mr-2 w-4 h-4" /> Reia quiz-ul
            </Button>
            <Link to={`/capitol/${chapter.slug}`} data-testid="quiz-back-to-chapter">
              <Button className="rounded-full bg-blue-600 hover:bg-blue-700 font-semibold w-full">
                <Brain className="mr-2 w-4 h-4" /> Înapoi la lecție
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
