<template>
  <header
    class="flex flex-wrap items-center justify-between border-b-2 border-sky-500 px-4 py-2 text-gray-900"
  >
    <h5 class="text-base font-semibold leading-6">{{ title }}</h5>
    <div v-if="showUnit" class="ml-auto text-sm">
      単位：円（消費税率・10%内税）
    </div>
  </header>
</template>

<script lang="ts" setup>
interface Props {
  title: string;
  showUnit?: boolean;
}

defineProps<Props>();
</script>
