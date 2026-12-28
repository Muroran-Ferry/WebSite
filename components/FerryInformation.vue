<template>
  <PageSection id="ferry">
    <template #header>フェリー案内</template>

    <section>
      <h4
        class="bg-rose-500 px-4 py-2 text-base font-semibold leading-6 text-white"
      >
        ブルーグレイス（青蘭航路）
      </h4>

      <p>
        室蘭と青森を結ぶ、津軽海峡フェリーの船です。2025年8月8日に就航しました。
      </p>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
        <section>
          <h5 class="text-base font-semibold leading-6 text-gray-900">
            船の大きさ
          </h5>
          <table class="mb-0 mt-4 w-full text-sm">
            <tbody>
              <tr v-for="spec in specs" :key="spec.label">
                <th scope="row" class="px-2 py-1 text-left">
                  {{ spec.label }}
                </th>
                <td class="px-2 py-1">{{ spec.value }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h5 class="text-base font-semibold leading-6 text-gray-900">
            船内の設備
          </h5>
          <ul class="mt-4 text-sm">
            <li v-for="facility in facilities" :key="facility">
              {{ facility }}
            </li>
          </ul>
        </section>
      </div>

      <section class="mt-8">
        <h5 class="text-base font-semibold leading-6 text-gray-900">客室</h5>
        <!-- NOTE: スマホ幅でもはみ出さないよう、定員と室数は等級の下に置く -->
        <table class="mb-0 mt-4 w-full text-sm">
          <thead>
            <tr>
              <th scope="col" class="px-2 py-1 text-left">等級</th>
              <th scope="col" class="px-2 py-1 text-left">特徴</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cabin in cabins" :key="cabin.name">
              <th scope="row" class="px-2 py-1 text-left">
                {{ cabin.name }}
                <span
                  v-for="room in cabin.rooms"
                  :key="room"
                  class="block text-xs font-normal"
                >
                  {{ room }}
                </span>
              </th>
              <td class="px-2 py-1">{{ cabin.description }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <p class="text-sm">
        検査などで、ほかの船が運航することがあります。設備の利用時間や船内図は
        <a
          href="https://www.tsugarukaikyo.co.jp/guide/ferry/blue_grace/"
          target="_blank"
          rel="noopener noreferrer"
        >
          津軽海峡フェリー公式サイト
          <ArrowTopRightOnSquareIcon class="inline-block size-4" />
        </a>
        をご確認ください。
      </p>
    </section>
  </PageSection>
</template>

<script lang="ts" setup>
import { ArrowTopRightOnSquareIcon } from '@heroicons/vue/24/outline';

/**
 * 出典: 津軽海峡フェリー「ブルーグレイス」（2026年12月29日確認）
 * https://www.tsugarukaikyo.co.jp/guide/ferry/blue_grace/
 */
const specs = [
  { label: '全長', value: '約144m' },
  { label: '総トン数', value: '8,897トン' },
  { label: '旅客定員', value: '422名' },
  { label: '速力', value: '約18.9ノット（時速約35km）' },
  { label: '積載台数', value: 'トラック65台または乗用車230台' },
];

const facilities = [
  '展望浴室（無料）',
  '案内所・売店',
  'オートショップ',
  'プロムナード（窓際の休憩スペース）',
  'ゲームコーナー',
  '赤ちゃんルーム',
  'ドッグルーム・ドッグバルコニー',
  'エレベーター・バリアフリートイレ',
  '無料Wi-Fi',
];

const cabins = [
  {
    name: 'スイート',
    rooms: ['2名×3室'],
    description: 'バス・トイレ、ドレッサー、冷蔵庫付きのツインの個室',
  },
  {
    name: 'ファースト',
    rooms: ['2名×3室', '4名×2室'],
    description: 'ベッド、ソファ、テーブル付きの個室',
  },
  {
    name: 'ファースト（わんこ同伴室）',
    rooms: ['2名×3室', '4名×2室'],
    description: '犬と一緒に過ごせる個室。わんこフェンスと空気清浄機付き',
  },
  {
    name: 'コンフォートシングル',
    rooms: ['1名×36室'],
    description: 'ベッドと机付きの1人用の個室。車いすでは入室できません',
  },
  {
    name: 'ビューシート',
    rooms: ['42席'],
    description: '海を眺められる、進行方向を向いたリクライニングシート',
  },
  {
    name: 'スタンダード',
    rooms: ['24名×8室', '22名×1室', '18名×1室'],
    description:
      'マットレス、鍵付きロッカー、コンセントのある相部屋。女性専用のレディースルームもあります',
  },
];
</script>
