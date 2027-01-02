<template>
  <div v-if="isLoading">読み込み中...</div>
  <div v-else-if="isFailed" class="text-sm text-gray-700">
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

const {
  items: announcements,
  isLoading,
  isFailed,
} = await useSiteData('/api/announcements', announcementSchema, 'お知らせ');
</script>
