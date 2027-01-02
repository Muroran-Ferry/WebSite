<template>
  <div v-if="isLoading || (announcements === null && status === 'pending')">
    読み込み中...
  </div>
  <div v-else-if="announcements === null" class="text-sm text-gray-700">
    お知らせを取得できませんでした。時間をおいて、もう一度開いてください。
  </div>
  <div v-else-if="announcements.length === 0">お知らせはありません</div>
  <div v-else class="space-y-1" role="list">
    <AnnouncementItem
      v-for="(announcement, i) in announcements"
      :key="i"
      :announcement="announcement"
      role="listitem"
    />
  </div>
</template>

<script lang="ts" setup>
import { announcementSchema } from '~/schemas/announcement_schema';

import type { Announcement } from '~/schemas/announcement_schema';

const { data, status } = await useLazyFetch('/api/announcements');

// computed
/**
 * 読み込み中かどうか（サイト内の移動では、データが届く前に表示が始まる）
 */
const isLoading = computed(() => {
  return !data.value && ['idle', 'pending'].includes(status.value);
});

/**
 * お知らせ（取得できなかったときは null）
 */
const announcements = computed((): Announcement[] | null => {
  if (isLoading.value) {
    return [];
  }

  const result = announcementSchema.array().safeParse(data.value);
  if (!result.success) {
    console.error('お知らせの取得に失敗しました:', result.error);
    return null;
  }
  return result.data;
});
</script>
