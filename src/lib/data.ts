import {
  SolutionCategory,
  TaskGrade,
  type WorkBookPlacement
} from './types';

// --- SOLUTION ダミーデータ ---
const solutionWorkbooks: WorkBookPlacement[] = [
  // PENDING（未分類）
  {
    id: 1,
    workBookId: 101,
    taskGrade: null,
    solutionCategory: SolutionCategory.PENDING,
    priority: 1,
    workBook: { id: 101, title: '二分探索の基本', workBookType: 'SOLUTION' }
  },
  {
    id: 2,
    workBookId: 102,
    taskGrade: null,
    solutionCategory: SolutionCategory.PENDING,
    priority: 2,
    workBook: { id: 102, title: '座標圧縮', workBookType: 'SOLUTION' }
  },
  {
    id: 3,
    workBookId: 103,
    taskGrade: null,
    solutionCategory: SolutionCategory.PENDING,
    priority: 3,
    workBook: { id: 103, title: '期待値の線形性', workBookType: 'SOLUTION' }
  },
  // DYNAMIC_PROGRAMMING
  {
    id: 4,
    workBookId: 104,
    taskGrade: null,
    solutionCategory: SolutionCategory.DYNAMIC_PROGRAMMING,
    priority: 1,
    workBook: {
      id: 104,
      title: 'ナップサック問題',
      workBookType: 'SOLUTION'
    }
  },
  {
    id: 5,
    workBookId: 105,
    taskGrade: null,
    solutionCategory: SolutionCategory.DYNAMIC_PROGRAMMING,
    priority: 2,
    workBook: { id: 105, title: '区間DP', workBookType: 'SOLUTION' }
  },
  {
    id: 6,
    workBookId: 106,
    taskGrade: null,
    solutionCategory: SolutionCategory.DYNAMIC_PROGRAMMING,
    priority: 3,
    workBook: { id: 106, title: '桁DP', workBookType: 'SOLUTION' }
  },
  // GRAPH
  {
    id: 7,
    workBookId: 107,
    taskGrade: null,
    solutionCategory: SolutionCategory.GRAPH,
    priority: 1,
    workBook: { id: 107, title: 'BFS/DFS 入門', workBookType: 'SOLUTION' }
  },
  {
    id: 8,
    workBookId: 108,
    taskGrade: null,
    solutionCategory: SolutionCategory.GRAPH,
    priority: 2,
    workBook: { id: 108, title: '最短経路問題', workBookType: 'SOLUTION' }
  },
  // DATA_STRUCTURE
  {
    id: 9,
    workBookId: 109,
    taskGrade: null,
    solutionCategory: SolutionCategory.DATA_STRUCTURE,
    priority: 1,
    workBook: {
      id: 109,
      title: 'Union-Find 入門',
      workBookType: 'SOLUTION'
    }
  },
  {
    id: 10,
    workBookId: 110,
    taskGrade: null,
    solutionCategory: SolutionCategory.DATA_STRUCTURE,
    priority: 2,
    workBook: {
      id: 110,
      title: 'セグメント木の基本',
      workBookType: 'SOLUTION'
    }
  },
  // STRING
  {
    id: 11,
    workBookId: 111,
    taskGrade: null,
    solutionCategory: SolutionCategory.STRING,
    priority: 1,
    workBook: {
      id: 111,
      title: 'ローリングハッシュ',
      workBookType: 'SOLUTION'
    }
  },
  // SEARCH_SIMULATION
  {
    id: 12,
    workBookId: 112,
    taskGrade: null,
    solutionCategory: SolutionCategory.SEARCH_SIMULATION,
    priority: 1,
    workBook: { id: 112, title: '全探索', workBookType: 'SOLUTION' }
  },
  {
    id: 13,
    workBookId: 113,
    taskGrade: null,
    solutionCategory: SolutionCategory.SEARCH_SIMULATION,
    priority: 2,
    workBook: { id: 113, title: 'bit全探索', workBookType: 'SOLUTION' }
  },
  // NUMBER_THEORY
  {
    id: 14,
    workBookId: 114,
    taskGrade: null,
    solutionCategory: SolutionCategory.NUMBER_THEORY,
    priority: 1,
    workBook: { id: 114, title: '素数判定', workBookType: 'SOLUTION' }
  },
  // COMBINATORICS
  {
    id: 15,
    workBookId: 115,
    taskGrade: null,
    solutionCategory: SolutionCategory.COMBINATORICS,
    priority: 1,
    workBook: { id: 115, title: '順列・組合せ', workBookType: 'SOLUTION' }
  }
];

// --- CURRICULUM ダミーデータ ---
const curriculumWorkbooks: WorkBookPlacement[] = [
  // Q10
  {
    id: 50,
    workBookId: 201,
    taskGrade: TaskGrade.Q10,
    solutionCategory: null,
    priority: 1,
    workBook: {
      id: 201,
      title: '出力の基本',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 51,
    workBookId: 202,
    taskGrade: TaskGrade.Q10,
    solutionCategory: null,
    priority: 2,
    workBook: {
      id: 202,
      title: '四則演算と変数',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 52,
    workBookId: 203,
    taskGrade: TaskGrade.Q10,
    solutionCategory: null,
    priority: 3,
    workBook: {
      id: 203,
      title: '条件分岐の基本',
      workBookType: 'CURRICULUM'
    }
  },
  // Q9
  {
    id: 53,
    workBookId: 204,
    taskGrade: TaskGrade.Q9,
    solutionCategory: null,
    priority: 1,
    workBook: {
      id: 204,
      title: 'ループの基本',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 54,
    workBookId: 205,
    taskGrade: TaskGrade.Q9,
    solutionCategory: null,
    priority: 2,
    workBook: {
      id: 205,
      title: '文字列操作の基本',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 55,
    workBookId: 206,
    taskGrade: TaskGrade.Q9,
    solutionCategory: null,
    priority: 3,
    workBook: {
      id: 206,
      title: '配列の基本',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 56,
    workBookId: 207,
    taskGrade: TaskGrade.Q9,
    solutionCategory: null,
    priority: 4,
    workBook: {
      id: 207,
      title: '多重ループ',
      workBookType: 'CURRICULUM'
    }
  },
  // Q8
  {
    id: 57,
    workBookId: 208,
    taskGrade: TaskGrade.Q8,
    solutionCategory: null,
    priority: 1,
    workBook: {
      id: 208,
      title: '計算量の見積もり',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 58,
    workBookId: 209,
    taskGrade: TaskGrade.Q8,
    solutionCategory: null,
    priority: 2,
    workBook: {
      id: 209,
      title: 'ソートの活用',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 59,
    workBookId: 210,
    taskGrade: TaskGrade.Q8,
    solutionCategory: null,
    priority: 3,
    workBook: {
      id: 210,
      title: 'Map/Setの活用',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 60,
    workBookId: 211,
    taskGrade: TaskGrade.Q8,
    solutionCategory: null,
    priority: 4,
    workBook: {
      id: 211,
      title: '累積和の基本',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 61,
    workBookId: 212,
    taskGrade: TaskGrade.Q8,
    solutionCategory: null,
    priority: 5,
    workBook: {
      id: 212,
      title: '二分探索の基本',
      workBookType: 'CURRICULUM'
    }
  },
  // Q7
  {
    id: 62,
    workBookId: 213,
    taskGrade: TaskGrade.Q7,
    solutionCategory: null,
    priority: 1,
    workBook: {
      id: 213,
      title: 'グラフの基本',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 63,
    workBookId: 214,
    taskGrade: TaskGrade.Q7,
    solutionCategory: null,
    priority: 2,
    workBook: {
      id: 214,
      title: 'DPの基本',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 64,
    workBookId: 215,
    taskGrade: TaskGrade.Q7,
    solutionCategory: null,
    priority: 3,
    workBook: {
      id: 215,
      title: '再帰関数',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 65,
    workBookId: 216,
    taskGrade: TaskGrade.Q7,
    solutionCategory: null,
    priority: 4,
    workBook: {
      id: 216,
      title: 'bit演算の基礎',
      workBookType: 'CURRICULUM'
    }
  },
  // Q6
  {
    id: 66,
    workBookId: 217,
    taskGrade: TaskGrade.Q6,
    solutionCategory: null,
    priority: 1,
    workBook: {
      id: 217,
      title: 'BFS/DFS応用',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 67,
    workBookId: 218,
    taskGrade: TaskGrade.Q6,
    solutionCategory: null,
    priority: 2,
    workBook: {
      id: 218,
      title: 'DP応用',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 68,
    workBookId: 219,
    taskGrade: TaskGrade.Q6,
    solutionCategory: null,
    priority: 3,
    workBook: {
      id: 219,
      title: 'Union-Find',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 69,
    workBookId: 220,
    taskGrade: TaskGrade.Q6,
    solutionCategory: null,
    priority: 4,
    workBook: {
      id: 220,
      title: '最短経路アルゴリズム',
      workBookType: 'CURRICULUM'
    }
  },
  {
    id: 70,
    workBookId: 221,
    taskGrade: TaskGrade.Q6,
    solutionCategory: null,
    priority: 5,
    workBook: {
      id: 221,
      title: 'セグメント木入門',
      workBookType: 'CURRICULUM'
    }
  }
];

/**
 * SOLUTION の placement をカテゴリ別の Record で返す
 */
export function getSolutionPlacements(): Record<string, WorkBookPlacement[]> {
  const grouped: Record<string, WorkBookPlacement[]> = {};

  for (const p of solutionWorkbooks) {
    const key = p.solutionCategory!;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(p);
  }

  // priority 順にソート
  for (const key of Object.keys(grouped)) {
    grouped[key].sort((a, b) => a.priority - b.priority);
  }

  return grouped;
}

/**
 * CURRICULUM の placement を TaskGrade 別の Record で返す
 */
export function getCurriculumPlacements(): Record<
  string,
  WorkBookPlacement[]
> {
  const grouped: Record<string, WorkBookPlacement[]> = {};

  for (const p of curriculumWorkbooks) {
    const key = p.taskGrade!;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(p);
  }

  for (const key of Object.keys(grouped)) {
    grouped[key].sort((a, b) => a.priority - b.priority);
  }

  return grouped;
}
