<template>
  <PageSection id="price">
    <template #header>運賃・料金</template>

    <div class="grid grid-cols-1 gap-4">
      <section>
        <h4
          class="bg-rose-500 px-4 py-2 text-base font-semibold leading-6 text-white"
        >
          青森発着（青蘭航路）
        </h4>
        <div class="py-4">
          <p>
            ご乗船日（A期間、B期間、C期間）により運賃が異なります。<br />
            該当する期間に対応する運賃・料金をご参照ください。
          </p>

          <SeiranPriceSchedule
            v-if="priceSchedules.length > 0"
            class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-stretch"
            :price-schedules="priceSchedules"
          />
          <p v-else-if="!isLoading && status !== 'pending'">
            A〜C期間の日程を表示できませんでした。ご乗船日がどの期間にあたるかは、
            <a
              href="https://www.tsugarukaikyo.co.jp/service/fare/muroran-aomori/"
              target="_blank"
              rel="noopener noreferrer"
            >
              津軽海峡フェリー公式サイト
              <ArrowTopRightOnSquareIcon class="inline-block size-4" />
            </a>
            をご確認ください。
          </p>

          <!-- 臨時運休 -->
          <SeiranNewYear2025Calendar v-if="false" class="mt-8" />
          <SeiranTemporarySuspension v-if="false" class="mt-8" />

          <PriceClassCalendar
            v-if="
              priceSchedules.length > 0 && calendarStartDate <= calendarEndDate
            "
            class="mt-8"
            :price-schedules="priceSchedules"
            :start-date="calendarStartDate"
            :end-date="calendarEndDate"
            :color="{
              A: 'bg-orange-100',
              B: 'bg-sky-200',
              C: 'bg-lime-100',
            }"
          />

          <section
            v-for="fare in seiranFares"
            :id="`seiran-fare-${fare.id}`"
            :key="fare.id"
            class="mt-8"
          >
            <h5
              class="mb-4 bg-sky-500 px-4 py-2 text-base font-semibold leading-6 text-white"
            >
              {{ fare.title }}
            </h5>
            <SeiranFareTables :fare="fare" />
          </section>

          <div class="mt-4 space-y-4">
            <header
              class="flex flex-wrap items-center justify-between border-b-2 border-sky-500 px-4 py-2 text-gray-900"
            >
              <h5 class="text-base font-semibold leading-6">各種割引</h5>
            </header>

            <div>
              <header
                class="flex flex-wrap items-center justify-between bg-gray-100 px-4 py-2"
              >
                <h6 class="text-sm font-semibold leading-5">
                  車輌・旅客運賃の往復割引
                </h6>
              </header>
              <div>
                <p>
                  同一航路で事前に往復で購入いただいた場合、往路乗船日より14日以内の復路運賃が1割引となります。
                </p>
                <ul>
                  <li class="text-xs">
                    特殊手荷物運賃は割引を適用いたしません。
                  </li>
                  <li class="text-xs">
                    インターネットによる予約とお電話にて成立した往復分の予約（例：往路を電話予約、復路をインターネット予約）の場合は往復割引の適用はいたしません。
                  </li>
                  <li class="text-xs">
                    復路乗船券は往路乗船日より14日を過ぎますと無効となります(払い戻し不可)。
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <header
                class="flex flex-wrap items-center justify-between bg-gray-100 px-4 py-2"
              >
                <h6 class="text-sm font-semibold leading-5">スーパー海割</h6>
              </header>
              <div>
                <p>
                  マイカーで少人数の旅行向けの割引です。2027年3月31日乗船分までは普通車（6m未満）16,000円、軽自動車14,000円、2027年4月1日乗船分からは普通車22,000円、軽自動車18,000円です（いずれも片道・運転者1名を含む）。
                </p>
                <ul>
                  <li class="text-xs">
                    同乗者1名につき、2027年3月31日乗船分までは大人2,500円、小児1,250円、2027年4月1日乗船分からは大人4,000円、小児2,000円の追加料金が必要です。
                  </li>
                  <li class="text-xs">
                    スタンダード等級のみ対象です。販売台数は各便先着順で、数に限りがあります。
                  </li>
                  <li class="text-xs">
                    事前予約・事前決済が必要です（WEB予約のカード払いは2日前、WEB予約のコンビニ払いと電話予約は5日前まで）。2027年4月1日乗船分からはWEB予約のみの受付です。
                  </li>
                  <li class="text-xs">
                    詳細は
                    <a
                      href="https://www.tsugarukaikyo.co.jp/plan/umiwari/superumiwari/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      津軽海峡フェリー公式サイト
                      <ArrowTopRightOnSquareIcon class="inline-block size-4" />
                    </a>
                    をご確認ください。
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <header
                class="flex flex-wrap items-center justify-between bg-gray-100 px-4 py-2"
              >
                <h6 class="text-sm font-semibold leading-5">
                  インターネット予約割引
                </h6>
              </header>
              <div>
                <p>
                  インターネット予約なら1割引となります。
                  乗船日の3ヶ月前から24時間お好きな時間に予約できます。
                </p>
              </div>
            </div>

            <div>
              <header
                class="flex flex-wrap items-center justify-between bg-gray-100 px-4 py-2"
              >
                <h6 class="text-sm font-semibold leading-5">旅客運賃割引</h6>
              </header>

              <div>
                <p>
                  団体割引（15名以上）、学生割引、身体障がい者、知的障がい者及び精神障がい者割引があります。
                  詳細は
                  <a
                    href="https://www.tsugarukaikyo.co.jp/service/fare/muroran-aomori/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    津軽海峡フェリー公式サイト
                    <ArrowTopRightOnSquareIcon class="inline-block size-4" />
                  </a>
                  をご確認ください。
                </p>
                <ul>
                  <li class="text-xs">各項を重複しての割引はいたしません。</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="mt-4">
            <header
              class="flex flex-wrap items-center justify-between border-b-2 border-sky-500 px-4 py-2 text-gray-900"
            >
              <h5 class="text-base font-semibold leading-6">免責</h5>
            </header>

            <ul>
              <li class="text-sm">
                記載の運賃・料金及び割引は、ページ作成時点のものです。予約時の運賃・料金が優先されます。
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h4
          class="bg-lime-500 px-4 py-2 text-base font-semibold leading-6 text-white"
        >
          宮古・八戸発着（宮蘭航路）
        </h4>
        <div class="py-4">
          <MiyaranSuspensionNotice />
        </div>
      </section>
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
import { ArrowTopRightOnSquareIcon } from '@heroicons/vue/24/outline';
import { cdate } from 'cdate';

import { seiranFares } from '~/constants/seiran_fares';
import { priceScheduleSchema } from '~/schemas/price_schedule_schema';
import type { PriceSchedule } from '~/schemas/price_schedule_schema';
import { getToday } from '~/utils/today';

const { data, status } = await useLazyFetch('/api/seiran-price-schedules');

/**
 * 読み込み中かどうか（サイト内の移動では、データが届く前に表示が始まる）
 */
const isLoading = computed(() => {
  return !data.value && ['idle', 'pending'].includes(status.value);
});

/**
 * A〜C期間の日程
 */
const priceSchedules = computed((): PriceSchedule[] => {
  if (isLoading.value) {
    return [];
  }

  const result = priceScheduleSchema.array().safeParse(data.value);
  if (!result.success) {
    console.error('A〜C期間の日程の取得に失敗しました:', result.error);
    return [];
  }
  return result.data;
});

const maxPriceScheduleEndDate = computed(() => {
  if (priceSchedules.value.length === 0) {
    return cdate(0);
  }

  return cdate(
    Math.max.apply(
      null,
      priceSchedules.value.map((priceSchedule) => {
        return priceSchedule.endDate.getTime();
      })
    )
  ).endOf('day');
});

const calendarStartDate = computed(() => {
  const date = cdate(getToday()).prev('month').startOf('month');
  return date;
});

const calendarEndDate = computed(() => {
  const date = cdate(getToday()).add(5, 'month').endOf('month');
  return date > maxPriceScheduleEndDate.value
    ? maxPriceScheduleEndDate.value
    : date;
});
</script>
