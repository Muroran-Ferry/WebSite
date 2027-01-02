<template>
  <div
    class="relative grid grid-cols-1 gap-4 overflow-y-hidden sm:grid-cols-3"
    :class="{
      'max-h-80': isOmitted,
    }"
  >
    <div v-for="month in months" :key="month" class="bg-gray-100 p-4">
      <h5 class="text-center text-base font-semibold leading-6">
        {{ cdate(month).format('YYYY年MM月') }}
      </h5>
      <PriceClassMonthCalendar
        :price-schedules="priceSchedules"
        :month="month"
        :start-date="startDate"
        :end-date="endDate"
        :holidays="holidays"
      />
    </div>
    <ClientOnly>
      <div v-if="isOmitted" class="absolute inset-x-0 bottom-0 z-10">
        <button
          type="button"
          class="mt-4 w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50"
          @click="isOmitted = !isOmitted"
        >
          {{ isOmitted ? 'もっと見る' : '閉じる' }}
        </button>
      </div>
    </ClientOnly>
  </div>
</template>

<script lang="ts" setup>
import { cdate } from 'cdate';

import { holidaySchema } from '~/schemas/holiday_schema';

import type { PriceSchedule } from '~/schemas/price_schedule_schema';
import { getMonths } from '~/utils/price_calendar';

interface Props {
  priceSchedules: PriceSchedule[];
  startDate: string;
  endDate: string;
}

const props = withDefaults(defineProps<Props>(), {});

// refs
/**
 * 省略表示するかどうか
 */
const isOmitted = ref(true);

// fetch
const { items } = await useSiteData('/api/holidays', holidaySchema, '祝日');

// computed
/**
 * 休日
 */
const holidays = computed(() => items.value.map((holiday) => holiday.date));

/**
 * 月の配列
 */
const months = computed(() => getMonths(props.startDate, props.endDate));
</script>
