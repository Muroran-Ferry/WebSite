<template>
  <table class="mb-0 mt-4 w-full text-sm">
    <thead>
      <tr>
        <th class="px-2 py-1 text-left">{{ heading }}</th>
        <th
          v-for="{ id, label, headerBg } in priceClasses"
          :key="id"
          class="whitespace-nowrap px-2 py-1 text-center"
          :class="headerBg"
        >
          {{ label }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, i) in rows" :key="i">
        <th class="px-2 py-1">
          {{ row.label }}
          <span v-if="row.note" class="text-xs">{{ row.note }}</span>
        </th>
        <td
          v-for="({ id, fareBg }, j) in priceClasses"
          :key="id"
          class="whitespace-nowrap px-2 py-1 text-center"
          :class="fareBg"
        >
          {{ formatYen(row.fares[j]) }}
        </td>
      </tr>
      <slot />
    </tbody>
  </table>
</template>

<script lang="ts" setup>
import { priceClasses } from '~/constants/price_classes';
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
