<template>
  <header
    class="flex flex-wrap items-center justify-between bg-gray-100 px-4 py-2"
  >
    <h6 class="text-sm font-semibold leading-5">{{ title }}</h6>
    <div v-if="note" class="text-xs">{{ note }}</div>
  </header>
</template>

<script lang="ts" setup>
interface Props {
  title: string;
  note?: string;
}

withDefaults(defineProps<Props>(), {
  note: undefined,
});
</script>
