<script lang="ts">
  import { Tabs, TabItem } from "flowbite-svelte";
  import KanbanBoard from "./_components/KanbanBoard.svelte";
</script>

<div class="container mx-auto max-w-7xl p-8">
  <h2 class="text-3xl font-extrabold text-center mb-8">
    Workbook Order Dashboard
  </h2>

  <Tabs tabStyle="underline">
    <TabItem open title="解法別">
      <KanbanBoard activeTab="solution" />
    </TabItem>
    <TabItem title="カリキュラム">
      <KanbanBoard activeTab="curriculum" />
    </TabItem>
  </Tabs>
</div>
