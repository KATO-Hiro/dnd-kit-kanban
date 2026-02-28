<script lang="ts">
  import type { WorkBookPlacement } from "$lib/types";
  import { createDroppable } from "@dnd-kit/svelte";
  import KanbanCard from "./KanbanCard.svelte";

  interface Props {
    columnKey: string;
    label: string;
    items: WorkBookPlacement[];
    group: string;
    type: string;
    isPinned?: boolean;
  }

  let {
    columnKey,
    label,
    items,
    group,
    type,
    isPinned = false,
  }: Props = $props();

  // カラムを droppable として登録する。
  // move() は target.id in items でカラム自体へのドロップを検出するため、
  // id は Record のキー (columnKey) と一致させる必要がある。
  // collisionPriority を Low (1) にして、カード同士の衝突判定を優先させる。
  const droppable = createDroppable({
    get id() {
      return columnKey;
    },
    accept: "item",
    collisionPriority: 1, // CollisionPriority.Low
  });
</script>

<div
  {@attach droppable.attach}
  class="flex w-72 flex-shrink-0 flex-col rounded-lg border bg-gray-50 dark:border-gray-600 dark:bg-gray-800
    {isPinned ? 'border-blue-300 dark:border-blue-600' : 'border-gray-200'}"
>
  <!-- Column Header -->
  <div
    class="flex items-center justify-between rounded-t-lg border-b px-4 py-3
      {isPinned
      ? 'border-blue-200 bg-blue-50 dark:border-blue-700 dark:bg-blue-900/30'
      : 'border-gray-200 bg-gray-100 dark:border-gray-600 dark:bg-gray-700'}"
  >
    <div class="flex items-center gap-2">
      {#if isPinned}
        <span class="text-blue-500" title="ピン留め">📌</span>
      {/if}
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white">
        {label}
      </h3>
    </div>
    <span
      class="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-gray-200 px-2 text-xs font-medium text-gray-800 dark:bg-gray-600 dark:text-gray-200"
    >
      {items.length}
    </span>
  </div>

  <!-- Cards -->
  <div
    class="flex flex-1 flex-col gap-2 overflow-y-auto p-3"
    style="max-height: 60vh;"
  >
    {#each items as placement, index (placement.id)}
      <KanbanCard {placement} {index} {group} {type} />
    {/each}

    {#if items.length === 0}
      <div
        class="rounded-lg border-2 border-dashed border-gray-300 p-4 text-center text-sm text-gray-400 dark:border-gray-600 dark:text-gray-500"
      >
        カードをここにドロップ
      </div>
    {/if}
  </div>
</div>
