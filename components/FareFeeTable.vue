<template>
  <table class="mb-0 mt-4 w-full text-sm">
    <tbody>
      <tr v-for="(row, i) in rows" :key="i">
        <th class="px-2 py-1">
          {{ row.label }}
          <span v-if="row.note" class="text-xs">{{ row.note }}</span>
        </th>
        <td class="whitespace-nowrap px-2 py-1">
          {{ row.fee.toLocaleString('ja-JP') }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script lang="ts" setup>
import type { FeeRow } from '~/constants/seiran_fares';

interface Props {
  rows: FeeRow[];
}

defineProps<Props>();
</script>
