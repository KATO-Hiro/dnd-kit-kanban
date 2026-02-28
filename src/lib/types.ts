// plan.md の DB 設計に基づく型定義（ダミーデータ用）

export const SolutionCategory = {
  PENDING: 'PENDING',
  SEARCH_SIMULATION: 'SEARCH_SIMULATION',
  DYNAMIC_PROGRAMMING: 'DYNAMIC_PROGRAMMING',
  DATA_STRUCTURE: 'DATA_STRUCTURE',
  GRAPH: 'GRAPH',
  TREE: 'TREE',
  NUMBER_THEORY: 'NUMBER_THEORY',
  ALGEBRA: 'ALGEBRA',
  COMBINATORICS: 'COMBINATORICS',
  GAME: 'GAME',
  STRING: 'STRING',
  GEOMETRY: 'GEOMETRY',
  OPTIMIZATION: 'OPTIMIZATION',
  OTHERS: 'OTHERS',
  ANALYSIS: 'ANALYSIS'
} as const;

export type SolutionCategory =
  (typeof SolutionCategory)[keyof typeof SolutionCategory];

export const TaskGrade = {
  Q10: 'Q10',
  Q9: 'Q9',
  Q8: 'Q8',
  Q7: 'Q7',
  Q6: 'Q6'
} as const;

export type TaskGrade = (typeof TaskGrade)[keyof typeof TaskGrade];

export const WorkBookType = {
  CURRICULUM: 'CURRICULUM',
  SOLUTION: 'SOLUTION'
} as const;

export type WorkBookType = (typeof WorkBookType)[keyof typeof WorkBookType];

/** WorkBook（簡易版：カンバンで必要なフィールドのみ） */
export interface WorkBook {
  id: number;
  title: string;
  workBookType: WorkBookType;
}

/** WorkBookPlacement（plan.md の DB 設計に対応） */
export interface WorkBookPlacement {
  id: number;
  workBookId: number;
  taskGrade: TaskGrade | null;
  solutionCategory: SolutionCategory | null;
  priority: number;
  workBook: WorkBook;
}

// --- 日本語ラベルマップ ---

export const SOLUTION_CATEGORY_LABELS: Record<SolutionCategory, string> = {
  PENDING: '未分類',
  SEARCH_SIMULATION: '探索・シミュレーション',
  DYNAMIC_PROGRAMMING: '動的計画法',
  DATA_STRUCTURE: 'データ構造',
  GRAPH: 'グラフ',
  TREE: '木',
  NUMBER_THEORY: '数学（整数論）',
  ALGEBRA: '数学（代数）',
  COMBINATORICS: '数え上げ・確率・期待値',
  GAME: 'ゲーム',
  STRING: '文字列',
  GEOMETRY: '幾何',
  OPTIMIZATION: '最適化',
  OTHERS: 'その他',
  ANALYSIS: '考察テクニック'
};

export const TASK_GRADE_LABELS: Record<TaskGrade, string> = {
  Q10: '10Q',
  Q9: '9Q',
  Q8: '8Q',
  Q7: '7Q',
  Q6: '6Q'
};

/** SolutionCategory の全値（PENDING 除く、セレクトボックス用） */
export const SOLUTION_CATEGORIES_WITHOUT_PENDING = Object.values(
  SolutionCategory
).filter((c) => c !== SolutionCategory.PENDING) as SolutionCategory[];

/** TaskGrade の全値 */
export const ALL_TASK_GRADES = Object.values(TaskGrade) as TaskGrade[];
