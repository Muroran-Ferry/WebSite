<template>
  <RouteSchedule header-class="bg-rose-500" route-name="青森発着（青蘭航路）">
    <template #header-description>
      <div class="mt-1 flex items-center text-sm font-semibold text-gray-50">
        運航事業者: 津軽海峡フェリー
      </div>
      <div class="mt-1 flex items-center text-sm font-semibold text-gray-50">
        運航期間: 2023年10月2日運航開始
      </div>
    </template>

    <section>
      <h5 class="text-lg font-semibold tracking-widest text-sky-500">
        室蘭 → 青森
      </h5>

      <div class="max-w-4xl gap-y-2 sm:flex sm:justify-between sm:gap-x-2">
        <ScheduleItem label="便名 (船舶)" :centered="false">
          2 (<a href="#ferry">ブルーグレイス</a>)
        </ScheduleItem>
        <ScheduleItem label="室蘭発" value="20:50" :centered="true" />
        <ScheduleItem label="青森着" value="翌3:50" :centered="true" />
        <ScheduleItem label="所要時間" value="7時間" :centered="true" />
        <ScheduleItem label="運休日" value="下記参照" :centered="true" />
      </div>
    </section>

    <section>
      <h5 class="text-lg font-semibold tracking-widest text-sky-500">
        青森 → 室蘭
      </h5>
      <p class="text-sm text-gray-700">
        2027年4月10日（土）からは青森発10:45、室蘭着17:45（所要7時間）に変わります。
      </p>
      <div class="max-w-4xl gap-y-2 sm:flex sm:justify-between sm:gap-x-2">
        <ScheduleItem label="便名 (船舶)" :centered="false">
          1 (<a href="#ferry">ブルーグレイス</a>)
        </ScheduleItem>
        <ScheduleItem label="青森発" value="10:40" :centered="true" />
        <ScheduleItem label="室蘭着" value="17:25" :centered="true" />
        <ScheduleItem label="所要時間" value="6時間45分" :centered="true" />
        <ScheduleItem label="運休日" value="下記参照" :centered="true" />
      </div>
    </section>

    <SeiranSuspensionTable
      v-for="suspension in suspensions"
      :key="suspension.title"
      v-bind="suspension"
    />

    <template #note>
      <div
        v-for="(note, i) in notes"
        :key="`seiran-note-${i}`"
        class="text-sm text-gray-700"
      >
        {{ note }}
      </div>
      <div class="text-sm text-gray-700">
        ※最新の運航情報は津軽海峡フェリーへお問い合わせください。
        <TsugaruKaikyoContact />
      </div>
    </template>
  </RouteSchedule>
</template>

<script lang="ts" setup>
const notes = ref([
  '※船舶法定検査及び船体整備のため運休、並びに一部ダイヤが変更になる場合がございます。',
  '※運航船舶は予告なく変更する場合がありますのでご了承ください。',
]);

/**
 * 運休のお知らせ
 *
 * 出典: 津軽海峡フェリー「室蘭～青森航路 時刻表」（2026年12月26日確認）
 * https://www.tsugarukaikyo.co.jp/service/timetable/muroran-aomori/
 */
const suspensions = [
  {
    title: '年末年始の運休（2026年12月29日～2027年1月4日）',
    rows: [
      { dates: ['12/29（火）'], fromMuroran: '運休', fromAomori: '運航' },
      {
        dates: ['12/30（水）', '～1/3（日）'],
        fromMuroran: '運休',
        fromAomori: '運休',
      },
      { dates: ['1/4（月）'], fromMuroran: '運航', fromAomori: '運休' },
      { dates: ['1/5（火）'], fromMuroran: '運航', fromAomori: '運航' },
    ],
  },
  {
    title: '船舶法定検査による運休（2027年3月28日～4月9日）',
    rows: [
      { dates: ['3/28（日）'], fromMuroran: '運休', fromAomori: '運航' },
      {
        dates: ['3/29（月）', '～4/9（金）'],
        fromMuroran: '運休',
        fromAomori: '運休',
      },
      {
        dates: ['4/10（土）'],
        fromMuroran: '運航',
        fromAomori: '運航（10:45発）',
      },
    ],
  },
];
</script>
