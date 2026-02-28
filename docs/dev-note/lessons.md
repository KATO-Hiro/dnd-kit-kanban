# 教訓メモ

## @dnd-kit/svelte: createSortable は {#each} の中で呼ばない

### NG パターン（フリーズする）

```svelte
<!-- KanbanColumn.svelte -->
{#each items as placement, index (placement.id)}
  {@const sortable = createSortable({ id: `card-${placement.id}`, index, ... })}
  <div {@attach sortable.attach}>...</div>
{/each}
```

`{@const}` はリアクティブな式なので `index` や `items` が変わるたびに再評価される。  
ドラッグ操作の途中で Sortable インスタンスが再生成・再 attach され、DragDropManager が管理対象を見失ってフリーズする。

### OK パターン（コンポーネントのトップレベルで呼ぶ）

```svelte
<!-- KanbanColumn.svelte -->
{#each items as placement, index (placement.id)}
  <KanbanCard {placement} {index} {group} {type} />
{/each}
```

```svelte
<!-- KanbanCard.svelte -->
<script lang="ts">
  let { placement, index, group, type } = $props();

  // ✅ トップレベルで1度だけ呼ぶ
  // ✅ object getter で $props() の変化をリアクティブに追跡させる
  const sortable = createSortable({
    get id()    { return placement.id; },  // ❗ データの .id と完全一致させる
    get index() { return index; },
    get group() { return group; },
    type: 'item',
    accept: 'item',
    get data()  { return { placement }; },
  });
</script>
```

キー付き `{#each (placement.id)}` によりコンポーネントインスタンスは再利用されるため、Sortable はドラッグ操作をまたいで生き続ける。

### object getter が必要な理由

`createSortable` 内部では `$effect.pre(() => { sortable.index = input.index; ... })` が走る。  
`input.index` が getter でないと、`createSortable` 呼び出し時の初期値しかキャプチャされず、以降の `$props()` の変化を追跡できない。

---

## @dnd-kit/helpers は別パッケージ

`move` ヘルパーは `@dnd-kit/svelte` に含まれない。別途インストールが必要。

```bash
pnpm add @dnd-kit/helpers
```

---

## Flowbite Svelte (v1) + Svelte 5: on:click は使えない

Flowbite Svelte v1 は Svelte 5 ネイティブのため `on:click` ディレクティブは型エラーになる。  
`onclick` プロパティか、コンポーネント側の props を使うこと。

---

## @dnd-kit 複数コンテナ: move() は onDragOver で呼ぶ

`Record<string, Items[]>` 形式の複数コンテナ（カンバンボード）では、`onDragEnd` ではなく **`onDragOver`** で `move()` を呼ぶ必要がある。

| イベント | 単一リスト | 複数コンテナ |
|---|---|---|
| `onDragStart` | スナップショット保存 | スナップショット保存 |
| `onDragOver` | 不要 | `items = move(items, event)` |
| `onDragEnd` | `items = move(items, event)` | キャンセル復元のみ |

`onDragEnd` だけで `move()` を呼ぶと、ドラッグ中にアイテムが別コンテナに入った時点で Svelte の `{#each}` のデータと OptimisticSortingPlugin の DOM 状態が矛盾しフリーズする。

公式ストーリー: `apps/stories-svelte/stories/Sortable/MultipleLists/MultipleListsApp.svelte`

---

## @dnd-kit: move() の ID マッチングとカラム droppable

### sortable の id はデータの id と完全一致させる

`move()` 内部の `findIndex` は `item.id === source.id` で照合する（参照: `@dnd-kit/helpers/src/move.ts`）。

```ts
// ❌ prefix を付けると 1 === "card-1" → false、move() がアイテムを見つけられない
get id() { return `card-${placement.id}`; }

// ✅ データの .id と同じ値をそのまま渡す
get id() { return placement.id; }
```

ID が不一致だと `hasSortableIndices` フォールバックが使われるが、
`onDragOver` で繰り返し呼ぶと `initialIndex` が古いデータを指して破綻する。

### カラムは droppable にする

`move()` は `target.id in items` でカラム自体へのドロップを検出する。
カラムが droppable でない場合、空のカラムやカード間の空白部分にドロップできない。

```svelte
// KanbanColumn.svelte
import { createDroppable } from '@dnd-kit/svelte';

const droppable = createDroppable({
  get id() { return columnKey; },  // Record のキーと一致
  accept: 'item',
  collisionPriority: 1,            // Low: カード同士の衝突を優先
});
```

公式ストーリーでは `createSortable` + `type: 'column'` だが、
カラムの並び替えが不要なら `createDroppable` で十分。

---

## mise でプロジェクトローカルに Node.js + pnpm を固定する

```bash
mise use node@24.13   # mise.toml に記録される
mise use pnpm@10      # 同上
```

これにより `mise.toml` がコミットされていれば CI・チームメンバーも同じバージョンを自動使用できる。
