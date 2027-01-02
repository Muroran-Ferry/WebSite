<template>
  <section>
    <h5 class="text-base font-semibold leading-6 text-gray-900">
      {{ title }}
    </h5>
    <!-- NOTE: スマホ幅でもはみ出さないよう、日付を縦に並べて2便を列にする -->
    <table class="mb-0 mt-4 w-full max-w-xl text-sm">
      <thead>
        <tr>
          <th scope="col" class="px-2 py-1 text-left">出発日</th>
          <th scope="col" class="px-2 py-1 text-center">
            <span class="inline-block">室蘭発</span>
            <span class="inline-block">（2便）</span>
          </th>
          <th scope="col" class="px-2 py-1 text-center">
            <span class="inline-block">青森発</span>
            <span class="inline-block">（1便）</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.dates.join()">
          <th scope="row" class="px-2 py-1 text-left">
            <span v-for="date in row.dates" :key="date" class="inline-block">
              {{ date }}
            </span>
          </th>
          <td class="px-2 py-1 text-center">{{ row.fromMuroran }}</td>
          <td class="px-2 py-1 text-center">{{ row.fromAomori }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script lang="ts" setup>
import type { SuspensionRow } from '~/utils/suspension';

interface Props {
  title: string;
  rows: SuspensionRow[];
}

defineProps<Props>();
</script>
