// localStorage helpers for progress + quiz scores
const PROGRESS_KEY = "fizimate.progress.v1";
const SCORES_KEY = "fizimate.scores.v1";

const safeParse = (v, fallback) => {
  try {
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

export const getCompleted = () => {
  if (typeof window === "undefined") return [];
  return safeParse(localStorage.getItem(PROGRESS_KEY), []);
};

export const markCompleted = (slug) => {
  const list = getCompleted();
  if (!list.includes(slug)) {
    list.push(slug);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(list));
  }
};

export const isCompleted = (slug) => getCompleted().includes(slug);

export const getScores = () => {
  if (typeof window === "undefined") return {};
  return safeParse(localStorage.getItem(SCORES_KEY), {});
};

export const saveScore = (slug, score, total) => {
  const scores = getScores();
  const prev = scores[slug];
  // Keep best score
  if (!prev || score > prev.score) {
    scores[slug] = { score, total, at: new Date().toISOString() };
    localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  }
};

export const getScore = (slug) => getScores()[slug];

export const resetAll = () => {
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(SCORES_KEY);
};
