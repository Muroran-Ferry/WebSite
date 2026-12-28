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
    <RouteSchedules
      class="prose mb-6 prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
    />
    <FacilityInformation
      class="prose mb-6 prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
    />
    <LazyAccessInformation
      class="prose mb-6 prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
    />
    <LazyBoardingReservation
      class="prose mb-6 prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
    />
    <LazyBoardingGuide
      class="prose mb-6 prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
    />
    <LazyTicketPrice
      class="prose mb-6 prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
    />
    <LazyTouristInformation
      class="prose mb-6 prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
    />

    <ClientOnly>
      <LazyGooglePlacesPhotos v-if="!bot" />
    </ClientOnly>

    <div class="bg-sky-500 pb-8">
      <LazyContactInformation
        class="prose prose-a:text-blue-600 prose-a:underline prose-a:decoration-blue-600 hover:prose-a:text-blue-900 hover:prose-a:decoration-blue-900"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { WebSite, Organization, WithContext } from 'schema-dts';
import { seiranStatus } from '~/schemas/seiran_status';
import type { SeiranStatus } from '~/schemas/seiran_status';

const config = useRuntimeConfig();

useJsonld((): [WithContext<WebSite>, WithContext<Organization>] => {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: '室蘭フェリーターミナル',
      url: 'https://muroran-ferry.net/',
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
      url: 'https://muroran-ferry.net/',
      description: config.public.SITE_DESCRIPTION,
    },
  ];
});

useSeoMeta({
  description: config.public.SITE_DESCRIPTION,
  ogTitle: '室蘭フェリーターミナル',
  ogSiteName: '室蘭フェリーターミナル',
  ogType: 'website',
  ogImage: '/ferryterminal.jpg',
  ogDescription: config.public.SITE_DESCRIPTION,
  twitterCard: 'summary',
  twitterTitle: '室蘭フェリーターミナル',
  twitterImage: '/ferryterminal.jpg',
  twitterDescription: config.public.SITE_DESCRIPTION,
});

// refs
const status = ref({
  loading: false,
  data: null as SeiranStatus | null,
});

const timer = ref<number | null>(null);

const bot = ref(true);

// methods
const fetchStatus = async () => {
  try {
    status.value.loading = true;
    const data = await $fetch(config.public.SEIRAN_STATUS_API_URL);
    status.value.data = seiranStatus.parse(data);
  } catch (error) {
    status.value.data = null;
    console.error(error);
  } finally {
    status.value.loading = false;
  }
};

// lifecycle
onMounted(async () => {
  // TEMP: 確認用。このあと戻す
  const log: string[] = ['dbgv6'];
  const t0 = { v: 0 };
  const add = (m: string) =>
    log.push(`${Math.round(performance.now() - t0.v)}:${m}`);
  const orig = window.scrollTo.bind(window);
  window.scrollTo = ((...args: unknown[]) => {
    const where = (new Error().stack ?? '').split('\n')[2]?.slice(-28);
    add(`T${JSON.stringify(args[0])}@${where}`);
    (orig as (...a: unknown[]) => void)(...args);
  }) as typeof window.scrollTo;
  window.addEventListener('popstate', () => add('Pcap'), { capture: true });
  window.addEventListener('popstate', () => add('Pbub'));
  const focus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (opt?: FocusOptions) {
    add(
      `F${this.tagName}.${this.className.slice(0, 12)} y=${Math.round(window.scrollY)}`
    );
    focus.call(this, opt);
    add(`F> y=${Math.round(window.scrollY)}`);
  };
  let last = 0;
  setTimeout(() => {
    const g = document.querySelector('#photo-gallery');
    for (const el of g?.parentElement?.children ?? []) {
      if (el !== g) el.setAttribute('aria-hidden', 'true');
    }
  }, 1000);
  window.addEventListener('scroll', () => {
    if (window.scrollY !== last) {
      last = window.scrollY;
      add(`s${Math.round(last)}`);
    }
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      t0.v = performance.now();
      add(
        `Esc y=${Math.round(window.scrollY)} sr=${history.scrollRestoration}`
      );
    }
    if (e.key === 'l') {
      const pre =
        document.querySelector('#dbg') ?? document.createElement('pre');
      pre.id = 'dbg';
      pre.setAttribute(
        'style',
        'position:fixed;left:0;bottom:0;z-index:999999;background:#fff;font-size:12px'
      );
      pre.textContent = log.join('\n');
      document.body.appendChild(pre);
    }
    if (e.key === 'f') history.forward();
    if (e.key === 'r') location.reload();
    if (e.key === 'b') history.go(-2);
    document.title = `len=${history.length} photo=${history.state?.photo} pos=${history.state?.position}`;
    setTimeout(() => {
      document.title = `len=${history.length} photo=${history.state?.photo} pos=${history.state?.position}`;
    }, 300);
  });
  bot.value = false; // TEMP: 確認用。このあと戻す

  await fetchStatus();

  if (!timer.value) {
    timer.value = window.setInterval(
      async () => {
        await fetchStatus();
      },
      1000 * 60 * 2
    );
  }
});

onUnmounted(() => {
  if (timer.value) {
    window.clearInterval(timer.value);
  }
});
</script>
