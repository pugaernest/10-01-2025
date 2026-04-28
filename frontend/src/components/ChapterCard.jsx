import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { chapterIcon } from "@/lib/icons";
import { isCompleted, getScore } from "@/lib/progress";

export default function ChapterCard({ chapter, index = 0 }) {
  const Icon = chapterIcon(chapter.iconName);
  const completed = isCompleted(chapter.slug);
  const score = getScore(chapter.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
    >
      <Link
        to={`/capitol/${chapter.slug}`}
        data-testid={`chapter-card-${chapter.slug}`}
        className="group block bg-white rounded-2xl p-7 border border-slate-200 hover:border-cyan-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
      >
        <div className="flex items-start justify-between mb-5">
          <div
            className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${chapter.color} text-white flex items-center justify-center shadow-md group-hover:shadow-cyan-300 transition-shadow`}
          >
            <Icon className="w-7 h-7" strokeWidth={2} />
            <span className="absolute -inset-1 rounded-2xl bg-cyan-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          {completed && (
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200"
              data-testid={`completed-badge-${chapter.slug}`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Studiat
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{chapter.title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">
          {chapter.short}
        </p>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center text-sm font-semibold text-blue-700 group-hover:text-cyan-600 transition-colors">
            Deschide lecția
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </span>
          {score && (
            <span
              className="text-xs font-mono text-cyan-700 bg-cyan-50 px-2 py-1 rounded-full"
              data-testid={`best-score-${chapter.slug}`}
            >
              {score.score}/{score.total}
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
