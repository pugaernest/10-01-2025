import { Atom, Flame, Droplets, Zap, Plug } from "lucide-react";

export const chapterIcon = (name) => {
  const map = { Atom, Flame, Droplets, Zap, Plug };
  return map[name] || Atom;
};
