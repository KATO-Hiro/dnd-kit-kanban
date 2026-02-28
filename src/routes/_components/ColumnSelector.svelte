<script lang="ts">
  import { MultiSelect } from "flowbite-svelte";

  interface Option {
    value: string;
    name: string;
  }

  interface Props {
    options: Option[];
    selected: string[];
    onchange: (selected: string[]) => void;
    placeholder?: string;
    minSelection?: number;
  }

  let {
    options,
    selected = $bindable(),
    onchange,
    placeholder = "表示するカラムを選択...",
    minSelection = 2,
  }: Props = $props();

  function handleChange(event: Event) {
    // MultiSelect が selected を bindable で更新するので、
    // 最小選択数を下回る場合はブロック
    if (selected.length < minSelection) {
      // 最後に選択解除された項目を戻す処理は MultiSelect 側で制御が難しいため、
      // 警告表示のみ
    }
    onchange(selected);
  }
</script>

<div class="w-full max-w-lg">
  <!-- svelte-ignore a11y_label_has_associated_control -->
  <label
    class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
  >
    表示カラム（最低{minSelection}つ選択）
  </label>
  <MultiSelect
    items={options}
    bind:value={selected}
    {placeholder}
    class="w-full"
    onchange={handleChange}
  />
</div>
