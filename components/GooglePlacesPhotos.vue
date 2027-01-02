<template>
  <PageSection id="photo-gallery">
    <template #header>フォトギャラリー</template>
    <div class="space-y-4">
      <p class="text-sm text-[#1f1f1f]">
        <span class="whitespace-nowrap" translate="no">Google Maps</span>
        に投稿されたフェリーターミナルの写真です。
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
        ><span translate="no">Google Maps</span> でもっと見る</nuxt-link
      >
    </div>
    <!-- 拡大表示の下に出す撮影者情報。Google の規約で、名前・アイコン・リンクを出す -->
    <Teleport v-if="caption && openedPhoto" :to="caption">
      <div
        v-for="(attr, i) in openedPhoto.authorAttributions"
        :key="i"
        class="flex min-w-0 items-center gap-2"
      >
        <img
          v-if="attr.photoURI"
          class="size-8 shrink-0 rounded-full"
          :src="attr.photoURI"
          alt=""
          width="32"
          height="32"
          referrerpolicy="no-referrer"
        />
        <span class="min-w-0 break-words">
          Photo by
          <a
            v-if="attr.uri"
            class="underline"
            :href="attr.uri"
            target="_blank"
            rel="noopener noreferrer"
            >{{ attr.displayName }}</a
          >
          <template v-else>{{ attr.displayName }}</template>
        </span>
      </div>
      <a
        v-if="openedPhoto.googleMapsURI"
        class="whitespace-nowrap underline"
        :href="openedPhoto.googleMapsURI"
        target="_blank"
        rel="noopener noreferrer"
        ><span translate="no">Google Maps</span> で見る</a
      >
      <span v-else class="whitespace-nowrap" translate="no">Google Maps</span>
    </Teleport>
  </PageSection>
</template>

<script lang="ts" setup>
import { Loader } from '@googlemaps/js-api-loader';
import PhotoSwipeLightbox from 'photoswipe/lightbox';

import 'photoswipe/style.css';

type Photo = {
  authorAttributions: google.maps.places.AuthorAttribution[];
  googleMapsURI: string | null;
  src: string;
  height: number;
  width: number;
};

const config = useRuntimeConfig();
const router = useRouter();

// ref
const photos = ref([] as Photo[]);
const gallery = ref<HTMLElement>();
const caption = shallowRef<HTMLElement>();
const openedPhoto = shallowRef<Photo>();

let lightbox: PhotoSwipeLightbox | undefined;
let openedScrollTop: number | undefined;
let position: number | undefined;

// 「戻る」で拡大だけを閉じるため、拡大中は同じ URL の履歴を1つ足し、
// その history.state の photo に表示中の写真の番号を入れておく
const isPhotoEntry = () => history.state?.photo !== undefined;

// 履歴を行き来すると vue-router が #price などの位置へ動かすので、そのあとで戻す
const restoreScroll = (top: number) => {
  const stop = router.afterEach(() => {
    stop();
    requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }));
  });
};

const onPopState = (event: PopStateEvent) => {
  // ページや位置指定をまたぐ移動は vue-router に任せる
  if (event.state?.position !== position) {
    lightbox?.pswp?.close();
    return;
  }

  const photo: number | undefined = event.state?.photo;
  if (photo === undefined) {
    lightbox?.pswp?.close();
    restoreScroll(openedScrollTop ?? window.scrollY);
  } else if (photo >= photos.value.length || !lightbox?.loadAndOpen(photo)) {
    history.back();
  } else {
    restoreScroll(window.scrollY);
  }
};

const stopTrackingPosition = router.afterEach(() => {
  position = history.state?.position;
});

onMounted(() => {
  // 写真を押したときの拡大表示。写真はあとから増えるが、押された時点の一覧が使われる
  lightbox = new PhotoSwipeLightbox({
    gallery: gallery.value,
    children: 'a[data-pswp-width]',
    pswpModule: () => import('photoswipe'),
    loop: false,
    // 撮影者情報が写真に重ならないように空け、タップでも隠れないようにする
    paddingFn: () => ({ top: 0, right: 0, bottom: 56, left: 0 }),
    tapAction: false,
    closeTitle: '閉じる',
    zoomTitle: '拡大・縮小',
    arrowPrevTitle: '前の写真',
    arrowNextTitle: '次の写真',
    errorMsg: '写真を読み込めませんでした',
  });
  lightbox.on('beforeOpen', () => {
    openedScrollTop = window.scrollY;
  });
  lightbox.on('change', () => {
    const pswp = lightbox?.pswp;
    if (!pswp || pswp.isDestroying) return;
    // masonry-wall は列ごとに並べるので、番号ではなく画像の URL で探す
    openedPhoto.value = photos.value.find(
      ({ src }) => src === pswp.currSlide?.data.src
    );
    const state = { ...history.state, photo: pswp.currIndex };
    if (isPhotoEntry()) {
      history.replaceState(state, '');
    } else {
      history.pushState(state, '');
    }
  });
  // 開く動きの途中では閉じられないため、その間に「戻る」が押されていたらここで閉じる
  lightbox.on('openingAnimationEnd', () => {
    if (!isPhotoEntry()) lightbox?.pswp?.close();
  });
  // ボタンや Esc で閉じたときは、足した履歴も戻す
  lightbox.on('close', () => {
    if (isPhotoEntry()) history.back();
  });
  lightbox.on('uiRegister', () => {
    lightbox?.pswp?.ui?.registerElement({
      name: 'caption',
      className:
        'absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-black/60 px-4 py-2 text-sm text-white',
      appendTo: 'root',
      onInit: (element) => {
        caption.value = element;
      },
    });
  });
  lightbox.on('destroy', () => {
    caption.value = undefined;
  });
  lightbox.init();

  position = history.state?.position;
  window.addEventListener('popstate', onPopState);
  // 拡大したまま再読み込みされたときは、足した履歴を戻す
  if (isPhotoEntry()) history.back();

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
            googleMapsURI: photo.googleMapsURI,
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
  window.removeEventListener('popstate', onPopState);
  stopTrackingPosition();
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
