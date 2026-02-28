<script lang="ts">
  import { createSortable } from "@dnd-kit/svelte/sortable";
  import type { WorkBookPlacement } from "$lib/types";

  interface Props {
    placement: WorkBookPlacement;
    index: number;
    group: string;
    type: string;
  }

  let { placement, index, group, type }: Props = $props();

  // createSortable はコンポーネントのトップレベルで1度だけ呼び出す。
  // キー付き {#each} によりコンポーネントインスタンスは再利用されるため、
  // ドラッグ操作中に Sortable が再生成されてフリーズする問題を回避できる。
  //
  // object getter を使うことで createSortable 内部の $effect が
  // $props() の変化をリアクティブに追跡できる。
  //
  // ⚠ id はデータの item.id と完全一致させること。
  //   move() 内部の findIndex は item.id === source.id で照合するため、
  //   "card-1" のような prefix を付けると === で不一致になり move() が機能しない。
  const sortable = createSortable({
    get id() {
      return placement.id;
    },
    get index() {
      return index;
    },
    get group() {
      return group;
    },
    type: "item",
    accept: "item",
    get data() {
      return { placement };
    },
  });
</script>

<div
  {@attach sortable.attach}
  class="rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition-shadow
    hover:shadow-md dark:border-gray-600 dark:bg-gray-700
    {sortable.isDragSource ? 'opacity-50 ring-2 ring-blue-400' : ''}
    {sortable.isDropTarget && !sortable.isDragSource
    ? 'ring-2 ring-green-400'
    : ''}"
>
  <div class="flex items-center gap-2">
    <span class="cursor-grab text-gray-400 dark:text-gray-500">⠿</span>
    <div class="min-w-0 flex-1">
      <p class="truncate text-sm font-medium text-gray-900 dark:text-white">
        {placement.workBook.title}
      </p>
      <p class="text-xs text-gray-500 dark:text-gray-400">
        ID: {placement.workBook.id}
      </p>
    </div>
  </div>
</div>
