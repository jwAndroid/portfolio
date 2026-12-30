export type Level = "Beginner" | "Intermediate" | "Advanced";
export type Context = "실무" | "사이드" | "학습 중";
export type Category = "mobile" | "frontend" | "backend" | "tools";

export interface Skill {
  name: string;
  icon: string;
  invertOnDark?: boolean;
  category: Category;
  context: Context;
  level: Level;
  score: 1 | 2 | 3 | 4 | 5;
  main?: boolean;
  related?: string;
}

/* ---------- data ---------- */
