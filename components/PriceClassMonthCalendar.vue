<template>
  <div class="not-prose">
    <table class="mt-2 w-full">
      <thead class="border-b border-gray-300">
        <tr>
          <th class="text-center text-red-600">日</th>
          <th class="text-center">月</th>
          <th class="text-center">火</th>
          <th class="text-center">水</th>
          <th class="text-center">木</th>
          <th class="text-center">金</th>
          <th class="text-center text-blue-600">土</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(week, i) in weeks"
          :key="i"
          :class="{
            'border-b border-gray-300': i !== weeks.length - 1,
          }"
        >
          <td
            v-for="(date, j) in week"
            :key="`${i}-${j}`"
            class="py-1 text-center"
            :class="date && getColor(date)"
          >
            <span
              v-if="date"
              :class="{
                'text-red-700': holidays.includes(date) || j === 0,
                'text-blue-700': j === 6,
                'rounded-sm ring-4 ring-white/80 ring-offset-2': date === today,
              }"
            >
              {{ Number(date.slice(8)) }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import { priceClasses } from '~/constants/price_classes';
import type { PriceSchedule } from '~/schemas/price_schedule_schema';
import { findPriceClass, getWeeks } from '~/utils/price_calendar';
import { getToday } from '~/utils/today';

interface Props {
  priceSchedules: PriceSchedule[];
  startDate: string;
  endDate: string;
  month: string;
  holidays: string[];
}

const props = withDefaults(defineProps<Props>(), {});

const weeks = computed(() => getWeeks(props.month));

const today = computed(() => getToday());

const getColor = (date: string) => {
  if (date < props.startDate || props.endDate < date) {
    return undefined;
  }
  const priceClass = findPriceClass(date, props.priceSchedules);
  return priceClasses.find(({ id }) => id === priceClass)?.bg;
};
</script>
