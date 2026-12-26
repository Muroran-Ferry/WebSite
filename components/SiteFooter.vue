<template>
  <footer class="border-t border-sky-200 bg-sky-500 pb-2 pt-8">
    <div class="space-y-1 text-center font-semibold text-gray-50">
      <div class="text-sm">
        最終更新日:
        <time :datetime="contentUpdatedAt">{{ updatedAtLabel }}</time>
      </div>
      <div>&copy; 2018-{{ updatedYear }} 室蘭港フェリー航路応援隊.</div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { contentUpdatedAt } = useAppConfig();

const [updatedYear, month, day] = contentUpdatedAt.split('-').map(Number);
const updatedAtLabel = `${updatedYear}年${month}月${day}日`;
</script>
