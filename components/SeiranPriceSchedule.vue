<template>
  <div class="not-prose">
    <div
      v-for="{ id, label, headerBg, bg } in priceClasses"
      :key="id"
      class="rounded-md"
      :class="bg"
    >
      <h5
        class="rounded-t-md py-2 text-center text-base font-semibold leading-6 text-gray-900 sm:text-sm"
        :class="headerBg"
      >
        {{ label }}
      </h5>
      <div class="px-4 py-2">
        <ul
          class="space-y-1 text-base text-gray-900 sm:mx-auto sm:w-fit sm:text-sm"
          role="list"
        >
          <PriceClassScheduleItem
            v-for="(priceSchedule, i) in priceSchedules.filter(
              ({ priceClass }) => priceClass === id
            )"
            :key="i"
            :price-schedule="priceSchedule"
            role="listitem"
          />
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { priceClasses } from '~/constants/price_classes';
import type { PriceSchedule } from '~/schemas/price_schedule_schema';

interface Props {
  priceSchedules: PriceSchedule[];
}

defineProps<Props>();
</script>
