import webpackStatsPlugin from 'rollup-plugin-webpack-stats';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      SITE_DESCRIPTION: process.env.NUXT_PUBLIC_SITE_DESCRIPTION,
      GTAG_ID: process.env.NUXT_PUBLIC_GTAG_ID,
      ADSENSE_CLIENT_ID: process.env.NUXT_PUBLIC_ADSENSE_CLIENT_ID,
      FRESHDESK_CONTACT_FORM_WIDGET_ID:
        process.env.NUXT_PUBLIC_FRESHDESK_CONTACT_FORM_WIDGET_ID,
      GOOGLE_MAPS_API_KEY: process.env.NUXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      PLACE_ID: process.env.NUXT_PUBLIC_PLACE_ID,
    },
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        // import しなくても使える型（google.maps.places など）
        types: ['google.maps'],
        // 配列の要素を取り出すたびに undefined の確認を求める Nuxt 4 の既定は、使わない
        noUncheckedIndexedAccess: false,
      },
    },
  },

  modules: [
    // Nuxt ESLint
    // https://eslint.nuxt.com/packages/module
    '@nuxt/eslint',

    'nuxt-jsonld',

    // Nuxt Image
    // https://image.nuxt.com/get-started/installation
    '@nuxt/image',
  ],

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      'postcss-import': {},
      'tailwindcss/nesting': {},
      tailwindcss: {},
      autoprefixer: {},
      ...(process.env.NODE_ENV === 'production' ? { cssnano: {} } : {}),
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ja',
        class: '[--scroll-mt:9rem] lg:[--scroll-mt:8rem]',
      },
      script: [
        process.env.NUXT_PUBLIC_ADSENSE_CLIENT_ID
          ? {
              src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NUXT_PUBLIC_ADSENSE_CLIENT_ID}`,
              async: true,
              crossorigin: 'anonymous',
              tagPosition: 'head',
            }
          : undefined,
      ],
    },
  },

  eslint: {},

  nitro: {
    storage: {
      // お知らせ・祝日・運賃の日程・運航状況（server/utils/siteData.ts で読む）
      siteData: { driver: 'cloudflareKVBinding', binding: 'SITE_DATA' },
    },
    devStorage: {
      // 手元の開発では KV の代わりにファイルを読む（README.md を参照）
      siteData: { driver: 'fs', base: './.data/site-data' },
    },
  },

  vite: {
    plugins: [
      // Output webpack-stats.json file
      // https://relative-ci.com/documentation/guides/bundle-stats/vite
      webpackStatsPlugin(),
    ],
  },

  compatibilityDate: '2024-07-15',
});
