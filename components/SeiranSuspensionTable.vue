<template>
  <section>
    <h5 class="text-base font-semibold leading-6 text-gray-900">
      {{ title }}
    </h5>
    <p class="mt-2 text-sm text-gray-700">{{ description }}</p>
    <div class="overflow-x-auto" data-scroll-hint>
      <table class="min-w-full divide-y divide-gray-300 text-sm">
        <thead>
          <tr>
            <th scope="col" class="whitespace-nowrap px-3 py-2 text-left">
              便 (発地)
            </th>
            <th
              v-for="column in columns"
              :key="column"
              scope="col"
              class="whitespace-nowrap px-3 py-2 text-center"
            >
              {{ column }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="row in rows" :key="row.label">
            <th scope="row" class="whitespace-nowrap px-3 py-2 text-left">
              {{ row.label }}
            </th>
            <td
              v-for="(cell, i) in row.cells"
              :key="i"
              class="whitespace-nowrap px-3 py-2 text-center"
            >
              {{ cell }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="note" class="text-sm text-gray-700">{{ note }}</p>
  </section>
</template>

<script lang="ts" setup>
interface Props {
  title: string;
  description: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
  note?: string;
}

withDefaults(defineProps<Props>(), {
  note: '',
});
</script>
