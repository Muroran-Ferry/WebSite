<template>
  <pre>DEBUG {{ status }} / {{ error?.message }} / {{ typeof data }}</pre>
  <div v-if="isLoading">読み込み中...</div>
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

const config = useRuntimeConfig();

const { data, status, error } = await useLazyFetch(config.public.ANNOUNCEMENT_API_URL);

// computed
/**
 * 読み込み中かどうか（サイト内の移動では、データが届く前に表示が始まる）
 */
const isLoading = computed(() => {
  return !data.value && ['idle', 'pending'].includes(status.value);
});

/**
 * お知らせ
 */
const announcements = computed((): Announcement[] => {
  if (isLoading.value) {
    return [];
  }

  const result = announcementSchema.array().safeParse(data.value);
  if (!result.success) {
    console.error(result.error);
    return [];
  }
  return result.data;
});
</script>
