<template>
  <table class="mb-0 mt-4 w-full text-sm">
    <thead>
      <tr>
        <th class="px-2 py-1 text-left">{{ heading }}</th>
        <th class="whitespace-nowrap bg-orange-300 px-2 py-1 text-center">
          A期間
        </th>
        <th class="whitespace-nowrap bg-sky-300 px-2 py-1 text-center">
          B期間
        </th>
        <th class="whitespace-nowrap bg-lime-300 px-2 py-1 text-center">
          C期間
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, i) in rows" :key="i">
        <th class="px-2 py-1">
          {{ row.label }}
          <span v-if="row.note" class="text-xs">{{ row.note }}</span>
        </th>
        <td class="whitespace-nowrap bg-orange-100 px-2 py-1 text-center">
          {{ formatYen(row.fares[0]) }}
        </td>
        <td class="whitespace-nowrap bg-sky-100 px-2 py-1 text-center">
          {{ formatYen(row.fares[1]) }}
        </td>
        <td class="whitespace-nowrap bg-lime-100 px-2 py-1 text-center">
          {{ formatYen(row.fares[2]) }}
        </td>
      </tr>
      <slot />
    </tbody>
  </table>
</template>

<script lang="ts" setup>
import type { FareRow } from '~/constants/seiran_fares';

interface Props {
  rows: FareRow[];
  heading?: string;
}

withDefaults(defineProps<Props>(), {
  heading: '',
});

const formatYen = (value: number) => value.toLocaleString('ja-JP');
</script>
