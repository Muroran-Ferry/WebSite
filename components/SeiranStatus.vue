<template>
  <div>
    <div v-if="status.data === null && status.loading" class="text-gray-500">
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
  </div>
</template>

<script lang="ts" setup>
import { cdate } from 'cdate';

import type { SeiranStatus } from '~/schemas/seiran_status';

interface Props {
  status: {
    loading: boolean;
    data: SeiranStatus | null;
  };
}

withDefaults(defineProps<Props>(), {});
</script>
