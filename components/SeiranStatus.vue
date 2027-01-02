<template>
  <div>
    <!-- NOTE: 外側の div は親から flex を受け取るので、中身を1つにまとめる -->
    <div>
      <div v-if="suspensions.length > 0" class="text-gray-700">
        <div class="text-xl font-semibold tracking-wider">
          <span v-if="isOneWay" class="inline-block"
            >{{ suspensions[0].from }}は</span
          >
          <span class="inline-block">{{ suspensions[0].name }}</span>
        </div>
        <div class="text-sm">
          <span v-for="text in resumptions" :key="text" class="inline-block">{{
            text
          }}</span>
          <span class="inline-block">運航予定です</span>
        </div>
      </div>

      <div v-if="isOneWay" class="mt-2 text-sm font-semibold text-gray-700">
        {{ suspensions[0].from === '室蘭発' ? '青森発' : '室蘭発' }}
      </div>

      <template v-if="suspensions.length < 2">
        <div
          v-if="status.data === null && status.loading"
          class="text-gray-500"
        >
          読み込み中...
        </div>
        <div v-else-if="status.data?.statusText" class="text-gray-700">
          <div class="space-x-1 leading-3">
            <span class="text-xl font-semibold tracking-wider">{{
              status.data.statusText
            }}</span>
            <span class="text-sm"
              >({{ cdate(status.data.updatedAt).format('H:mm') }}現在)</span
            >
          </div>
          <div class="hidden text-xs text-gray-500 sm:block">
            ※津軽海峡フェリー株式会社のホームページから取得した情報です。
          </div>
        </div>
        <div v-else class="text-sm text-gray-700">
          運航状況を取得できませんでした。
          <a
            class="text-blue-600 underline decoration-blue-600 hover:text-blue-900 hover:decoration-blue-900"
            href="https://www.tsugarukaikyo.co.jp/"
            target="_blank"
            rel="noopener noreferrer"
            >津軽海峡フェリー公式サイト</a
          >
          でご確認ください。
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { cdate } from 'cdate';

import { seiranSuspensions } from '~/constants/seiran_suspensions';
import type { SeiranStatus } from '~/schemas/seiran_status';
import { getToday } from '~/utils/today';

interface Props {
  status: {
    loading: boolean;
    data: SeiranStatus | null;
  };
}

const props = withDefaults(defineProps<Props>(), {});

const today = ref(getToday());

// 開いたまま日付が変わっても、運航状況の定期取得に合わせて切り替える
watch(
  () => props.status.loading,
  () => {
    today.value = getToday();
  }
);

/**
 * 今日が運休の便（室蘭発・青森発）
 */
const suspensions = computed(() => {
  return seiranSuspensions
    .flatMap(({ name, fromMuroran, fromAomori }) => [
      { name, from: '室蘭発', ...fromMuroran },
      { name, from: '青森発', ...fromAomori },
    ])
    .filter(({ start, end }) => {
      return start <= today.value && today.value <= end;
    });
});

/**
 * 片方だけが運休かどうか
 */
const isOneWay = computed(() => suspensions.value.length === 1);

/**
 * 運航が始まる日（両方の便が同じ日なら1つにまとめる）
 */
const resumptions = computed(() => {
  const dates = suspensions.value.map(({ end }) => {
    return cdate(end).add(1, 'day').format('M月D日');
  });
  if (dates.length === 2 && dates[0] === dates[1]) {
    const ports = suspensions.value.map(({ from }) => from).join('・');
    return [`${ports}とも`, `${dates[0]}から`];
  }
  return suspensions.value.map(({ from }, i) => {
    return `${from}は${dates[i]}から${i < dates.length - 1 ? '、' : ''}`;
  });
});
</script>
