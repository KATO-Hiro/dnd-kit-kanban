<script lang="ts">
  import { DragDropProvider, DragOverlay } from "@dnd-kit/svelte";
  import { move } from "@dnd-kit/helpers";
  import {
    SolutionCategory,
    type WorkBookPlacement,
    SOLUTION_CATEGORY_LABELS,
    TASK_GRADE_LABELS,
    SOLUTION_CATEGORIES_WITHOUT_PENDING,
    ALL_TASK_GRADES,
    type SolutionCategory as SolutionCategoryType,
    type TaskGrade as TaskGradeType,
  } from "$lib/types";
  import { getSolutionPlacements, getCurriculumPlacements } from "$lib/data";
  import KanbanColumn from "./KanbanColumn.svelte";
  import ColumnSelector from "./ColumnSelector.svelte";

  interface Props {
    activeTab: "solution" | "curriculum";
  }

  let { activeTab }: Props = $props();

  // --- State ---
  let solutionData: Record<string, WorkBookPlacement[]> = $state(
    getSolutionPlacements(),
  );
  let curriculumData: Record<string, WorkBookPlacement[]> = $state(
    getCurriculumPlacements(),
  );

  // SOLUTION: PENDING は常時表示 + 選択した他カテゴリ
  let selectedSolutionCols: string[] = $state([
    SolutionCategory.DYNAMIC_PROGRAMMING,
    SolutionCategory.GRAPH,
    SolutionCategory.DATA_STRUCTURE,
    SolutionCategory.SEARCH_SIMULATION,
  ]);

  // CURRICULUM: 選択した TaskGrade
  let selectedCurriculumCols: string[] = $state(["Q10", "Q9", "Q8", "Q7"]);

  // スナップショット（楽観的更新のロールバック用）
  let solutionSnapshot: Record<string, WorkBookPlacement[]> | null =
    $state(null);
  let curriculumSnapshot: Record<string, WorkBookPlacement[]> | null =
    $state(null);

  // --- Derived: 表示するカラム ---
  let visibleSolutionColumns = $derived.by(() => {
    // PENDING は常時最初に表示
    const cols: string[] = [SolutionCategory.PENDING];
    for (const c of selectedSolutionCols) {
      if (!cols.includes(c)) cols.push(c);
    }
    return cols;
  });

  let visibleCurriculumColumns = $derived.by(() => {
    return selectedCurriculumCols.slice().sort((a, b) => {
      const order = ALL_TASK_GRADES as readonly string[];
      return order.indexOf(a) - order.indexOf(b);
    });
  });

  // --- Selector options ---
  const solutionSelectorOptions = SOLUTION_CATEGORIES_WITHOUT_PENDING.map(
    (c) => ({
      value: c,
      name: SOLUTION_CATEGORY_LABELS[c],
    }),
  );

  const curriculumSelectorOptions = ALL_TASK_GRADES.map((g) => ({
    value: g,
    name: TASK_GRADE_LABELS[g],
  }));

  // --- DnD handlers ---

  function onDragStartSolution() {
    solutionSnapshot = structuredClone($state.snapshot(solutionData));
  }

  function onDragOverSolution(event: any) {
    solutionData = move(solutionData, event);
  }

  function onDragEndSolution(event: any) {
    if (event.canceled) {
      if (solutionSnapshot) {
        solutionData = solutionSnapshot;
      }
      solutionSnapshot = null;
      return;
    }

    // 本番: ここで form action を呼んで保存
    console.log(
      "[DnD] Solution placements updated:",
      $state.snapshot(solutionData),
    );

    // priority を再計算
    recalcPriorities(solutionData);
    solutionSnapshot = null;
  }

  function onDragStartCurriculum() {
    curriculumSnapshot = structuredClone($state.snapshot(curriculumData));
  }

  function onDragOverCurriculum(event: any) {
    curriculumData = move(curriculumData, event);
  }

  function onDragEndCurriculum(event: any) {
    if (event.canceled) {
      if (curriculumSnapshot) {
        curriculumData = curriculumSnapshot;
      }
      curriculumSnapshot = null;
      return;
    }

    console.log(
      "[DnD] Curriculum placements updated:",
      $state.snapshot(curriculumData),
    );

    recalcPriorities(curriculumData);
    curriculumSnapshot = null;
  }

  /** パネル内カードの priority を 1,2,3... で振り直す */
  function recalcPriorities(data: Record<string, WorkBookPlacement[]>) {
    for (const key of Object.keys(data)) {
      data[key].forEach((item, i) => {
        item.priority = i + 1;
      });
    }
  }

  function handleSolutionColChange(selected: string[]) {
    selectedSolutionCols = selected;
  }

  function handleCurriculumColChange(selected: string[]) {
    selectedCurriculumCols = selected;
  }

  /** カラムキーからラベルを取得 */
  function getColumnLabel(key: string, tab: "solution" | "curriculum"): string {
    if (tab === "solution") {
      return SOLUTION_CATEGORY_LABELS[key as SolutionCategoryType] ?? key;
    }
    return TASK_GRADE_LABELS[key as TaskGradeType] ?? key;
  }
</script>

{#if activeTab === "solution"}
  <!-- SOLUTION タブ -->
  <div class="mb-4">
    <ColumnSelector
      options={solutionSelectorOptions}
      bind:selected={selectedSolutionCols}
      onchange={handleSolutionColChange}
      placeholder="表示する解法カテゴリを選択..."
      minSelection={2}
    />
  </div>

  <DragDropProvider
    onDragStart={onDragStartSolution}
    onDragOver={onDragOverSolution}
    onDragEnd={onDragEndSolution}
  >
    <div class="flex gap-4 overflow-x-auto pb-4">
      {#each visibleSolutionColumns as colKey (colKey)}
        <KanbanColumn
          columnKey={colKey}
          label={getColumnLabel(colKey, "solution")}
          items={solutionData[colKey] ?? []}
          group={colKey}
          type="solution"
          isPinned={colKey === SolutionCategory.PENDING}
        />
      {/each}
    </div>
    <DragOverlay>
      {#snippet children(source)}
        <div
          class="rounded-lg border border-blue-300 bg-blue-50 p-3 shadow-lg dark:border-blue-600 dark:bg-blue-900/50"
        >
          <p class="text-sm font-medium text-blue-900 dark:text-blue-100">
            {source?.data?.placement?.workBook?.title ?? "ドラッグ中..."}
          </p>
        </div>
      {/snippet}
    </DragOverlay>
  </DragDropProvider>
{:else}
  <!-- CURRICULUM タブ -->
  <div class="mb-4">
    <ColumnSelector
      options={curriculumSelectorOptions}
      bind:selected={selectedCurriculumCols}
      onchange={handleCurriculumColChange}
      placeholder="表示する難易度を選択..."
      minSelection={2}
    />
  </div>

  <DragDropProvider
    onDragStart={onDragStartCurriculum}
    onDragOver={onDragOverCurriculum}
    onDragEnd={onDragEndCurriculum}
  >
    <div class="flex gap-4 overflow-x-auto pb-4">
      {#each visibleCurriculumColumns as colKey (colKey)}
        <KanbanColumn
          columnKey={colKey}
          label={getColumnLabel(colKey, "curriculum")}
          items={curriculumData[colKey] ?? []}
          group={colKey}
          type="curriculum"
        />
      {/each}
    </div>
    <DragOverlay>
      {#snippet children(source)}
        <div
          class="rounded-lg border border-green-300 bg-green-50 p-3 shadow-lg dark:border-green-600 dark:bg-green-900/50"
        >
          <p class="text-sm font-medium text-green-900 dark:text-green-100">
            {source?.data?.placement?.workBook?.title ?? "ドラッグ中..."}
          </p>
        </div>
      {/snippet}
    </DragOverlay>
  </DragDropProvider>
{/if}
