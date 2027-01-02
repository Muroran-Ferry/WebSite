<template>
  <div>
    <ToppageHero class="not-prose z-0">
      <div class="hidden w-full sm:absolute sm:bottom-[12%] sm:z-50 sm:block">
        <div class="mx-auto max-w-7xl space-y-4 px-16 xl:px-24">
          <div
            class="flex w-full max-w-xl items-stretch rounded-md bg-white/80 p-4"
          >
            <header class="flex-none px-4 py-2">
              <h3 class="text-xl font-semibold text-sky-500">運航状況</h3>
            </header>

            <ClientOnly>
              <SeiranStatus
                class="not-prose inline-flex items-center px-4 py-2"
                :status="status"
              />
              <template #fallback>
                <div class="inline-flex items-center px-4 py-2 text-gray-500">
                  読み込み中...
                </div>
              </template>
            </ClientOnly>
          </div>

          <div class="w-full max-w-xl rounded-md bg-white/80 p-4">
            <header class="mb-2 border-b border-sky-500">
              <h3
                class="w-fit border-b-4 border-sky-500 text-xl font-semibold text-sky-500"
              >
                お知らせ
              </h3>
            </header>

            <AnnouncementList class="not-prose" />
          </div>
        </div>
      </div>
    </ToppageHero>
    <MainMenu class="not-prose relative z-10" />

    <div class="w-full sm:hidden">
      <section id="status" class="mx-auto max-w-7xl p-6 lg:px-8">
        <div class="flex items-stretch border-4 border-sky-500">
          <header
            class="inline-flex flex-none items-center bg-sky-500 px-4 py-2"
          >
            <h3 class="text-xl font-semibold leading-6 text-gray-100">
              運航状況
            </h3>
          </header>
          <ClientOnly>
            <SeiranStatus
              class="not-prose inline-flex items-center px-4 py-2"
              :status="status"
            />
            <template #fallback>
              <div class="inline-flex items-center px-4 py-2 text-gray-500">
                読み込み中...
              </div>
            </template>
          </ClientOnly>
        </div>
      </section>

      <PageSection id="announcements">
        <template #header>お知らせ</template>
        <AnnouncementList class="not-prose" />
      </PageSection>
    </div>

    <EventCampaigns class="not-prose" />
    <RouteSchedules class="mb-6" :class="proseClass" />
    <FerryInformation class="mb-6" :class="proseClass" />
    <FacilityInformation class="mb-6" :class="proseClass" />
    <LazyAccessInformation class="mb-6" :class="proseClass" />
    <LazyBoardingReservation class="mb-6" :class="proseClass" />
    <LazyBoardingGuide class="mb-6" :class="proseClass" />
    <LazyTicketPrice class="mb-6" :class="proseClass" />
    <LazyTouristInformation class="mb-6" :class="proseClass" />

    <ClientOnly>
      <LazyGooglePlacesPhotos v-if="!bot" />
    </ClientOnly>

    <div class="bg-sky-500 pb-8">
      <LazyContactInformation :class="proseClass" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { WebSite, Organization, WithContext } from 'schema-dts';
import { isbot } from 'isbot';

const config = useRuntimeConfig();

// 検索や SNS に伝える、本番のサイトの URL
const siteUrl = 'https://muroran-ferry.net/';

// SNS で共有したときの画像（OGP の画像は、相対パスでは読まれない）
const ogImage = new URL('/ferryterminal.jpg', siteUrl).href;

// 各セクションの本文とリンクの見た目
const proseClass =
  'prose prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900';

useJsonld((): [WithContext<WebSite>, WithContext<Organization>] => {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: '室蘭フェリーターミナル',
      url: siteUrl,
      alternateName: [
        '室蘭フェリーターミナル',
        '室蘭港フェリーターミナル',
        'Muroran Ferry Terminal',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: '室蘭フェリーターミナル',
      url: siteUrl,
      description: config.public.SITE_DESCRIPTION,
    },
  ];
});

useSeoMeta({
  description: config.public.SITE_DESCRIPTION,
  ogTitle: '室蘭フェリーターミナル',
  ogSiteName: '室蘭フェリーターミナル',
  ogType: 'website',
  ogImage,
  ogDescription: config.public.SITE_DESCRIPTION,
  twitterCard: 'summary',
  twitterTitle: '室蘭フェリーターミナル',
  twitterImage: ogImage,
  twitterDescription: config.public.SITE_DESCRIPTION,
});

const status = useSeiranStatus();

const bot = ref(true);

onMounted(() => {
  bot.value = isbot(window.navigator.userAgent);
});
</script>
