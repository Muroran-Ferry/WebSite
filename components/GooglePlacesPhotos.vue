<template>
  <PageSection id="photo-gallery">
    <template #header>フォトギャラリー</template>
    <div class="space-y-4">
      <p class="text-sm text-gray-700">
        Google Maps に投稿されたフェリーターミナルの写真です。
      </p>
      <div ref="gallery">
        <masonry-wall
          :items="photos"
          :ssr-columns="1"
          :column-width="300"
          :gap="16"
        >
          <template #default="{ item }: { item: Photo }">
            <a
              class="relative block"
              :href="item.src"
              :data-pswp-width="item.width"
              :data-pswp-height="item.height"
            >
              <img
                class="h-auto w-full"
                :src="item.src"
                :width="item.width"
                :height="item.height"
                :alt="`${item.authorAttributions
                  .map((attr) => `${attr.displayName}さん`)
                  .join('，')}が撮影した室蘭フェリーターミナル`"
                loading="lazy"
              />
              <div
                class="photo-by absolute right-1 top-1 bg-white/50 p-1 text-xs"
              >
                Photo by
                <template v-for="(attr, i) in item.authorAttributions" :key="i">
                  <NuxtLink
                    v-if="attr.uri"
                    class="text-blue-600 underline decoration-blue-600"
                    :to="attr.uri"
                    target="_blank"
                    rel="noopener noreferrer"
                    >{{ attr.displayName }}</NuxtLink
                  >
                  <span v-else>{{ attr.displayName }}</span>
                </template>
              </div>
            </a>
          </template>
        </masonry-wall>
      </div>
      <nuxt-link
        :to="`https://www.google.com/maps/search/?api=1&query=${encodeURI(
          '室蘭フェリーターミナル'
        )}&query_place_id=${config.public.PLACE_ID}`"
        class="block w-full rounded-md bg-sky-500 px-4 py-2 text-center font-semibold text-white"
        target="_blank"
        rel="noopener noreferrer"
        >Google Maps でもっと見る</nuxt-link
      >
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
import { Loader } from '@googlemaps/js-api-loader';
import PhotoSwipeLightbox from 'photoswipe/lightbox';

import 'photoswipe/style.css';

type Photo = {
  authorAttributions: google.maps.places.AuthorAttribution[];
  src: string;
  height: number;
  width: number;
};

const config = useRuntimeConfig();

// ref
const photos = ref([] as Photo[]);
const gallery = ref<HTMLElement>();

let lightbox: PhotoSwipeLightbox | undefined;

onMounted(() => {
  // 写真を押したときの拡大表示。写真はあとから増えるが、押された時点の一覧が使われる
  lightbox = new PhotoSwipeLightbox({
    gallery: gallery.value,
    children: 'a[data-pswp-width]',
    pswpModule: () => import('photoswipe'),
    loop: false,
    closeTitle: '閉じる',
    zoomTitle: '拡大・縮小',
    arrowPrevTitle: '前の写真',
    arrowNextTitle: '次の写真',
    errorMsg: '写真を読み込めませんでした',
  });
  lightbox.init();

  // Google Maps API (Places API)
  const loader = new Loader({
    apiKey: config.public.GOOGLE_MAPS_API_KEY,
    version: 'beta',
    libraries: ['places'],
  });

  // 写真の最大幅を画面幅と 1000px のうち小さい方にする
  const maxWidth = Math.min(window.innerWidth, 1000);

  // Google Maps API の Places API から写真を取得する
  loader
    .importLibrary('places')
    .then(async ({ Place }) => {
      const { place } = await new Place({
        id: config.public.PLACE_ID,
      }).fetchFields({ fields: ['photos'] });
      // NOTE: APIコール数を抑えるため、写真は最大8枚まで取得する
      photos.value =
        place.photos?.slice(0, 8)?.map((photo) => {
          // 拡大表示には、元の写真ではなく取得する画像の大きさが要る
          const scale = Math.min(1, maxWidth / photo.widthPx);
          return {
            authorAttributions: photo.authorAttributions,
            src: photo.getURI({ maxWidth }),
            height: Math.round(photo.heightPx * scale),
            width: Math.round(photo.widthPx * scale),
          };
        }) ?? [];
    })
    .catch((error) => {
      console.error(error);
    });
});

onUnmounted(() => {
  lightbox?.destroy();
});
</script>

<style scoped lang="postcss">
.photo-by :not(:last-child) {
  &::after {
    content: ', ';
  }
}
</style>
