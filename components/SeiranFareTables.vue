<template>
  <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
    <div class="space-y-4">
      <FareHeading title="旅客運賃" show-unit />

      <div>
        <ul class="text-sm">
          <li>
            旅客運賃割引・割増後の端数処理については、10円未満の端数切り上げとなります。
          </li>
          <li>
            スイート・ファーストの定員未満のご利用時は、貸切料金が必要となります。
          </li>
        </ul>
      </div>

      <div>
        <FareSubheading title="大人" note="（12歳以上）" />

        <FareClassTable :rows="fare.adult" />
      </div>

      <div>
        <FareSubheading title="小児" note="（6歳以上12歳未満）" />

        <div class="mt-4 text-sm">大人運賃の半額 ※10円未満の端数は四捨五入</div>
      </div>

      <div>
        <FareSubheading title="幼児" note="（6歳未満）" />

        <div class="mt-4 text-sm">
          <ul>
            <li>
              大人1名に同伴される6歳未満の幼児は1名のみ無料です。ただし、指定席・個室ベッドをご利用になるときは小児運賃を適用いたします。
            </li>
            <li>大人1名に同伴される1名を超える幼児は小児運賃が必要です。</li>
            <li>1歳未満の乳児は無料です。</li>
          </ul>
        </div>
      </div>

      <div>
        <FareSubheading title="ドライバー差額" />

        <FareClassTable :rows="fare.driverUpgrade" />

        <ul>
          <li class="text-xs">
            自動車の運転者1名は車輌運賃でスタンダードにご乗船いただけます。「ドライバー差額」とはスタンダード以外でのお申し込みの場合にかかる追加代金です。
          </li>
        </ul>
      </div>

      <div>
        <FareSubheading title="学生割引" />

        <FareClassTable :rows="fare.student" />

        <ul>
          <li class="text-xs">所定の割引証、または学生証が必要です。</li>
        </ul>
      </div>

      <div>
        <FareSubheading title="その他" />

        <table class="mb-0 mt-4 w-full text-sm">
          <tbody>
            <tr>
              <th class="px-2 py-1">船室貸切</th>
              <td class="px-2 py-1">船室非利用客数×1旅客当たりの運賃×0.5</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="space-y-6">
      <div class="space-y-4">
        <FareHeading title="車輌運賃（小型車以上）" show-unit />

        <FareClassTable heading="区分" :rows="fare.vehicle">
          <tr>
            <th class="px-2 py-1">6m以上</th>
            <td colspan="3" class="px-2 py-1 text-center text-xs">
              <a
                href="https://www.tsugarukaikyo.co.jp/service/fare/muroran-aomori/#fare_6m"
                target="_blank"
                rel="noopener noreferrer"
              >
                津軽海峡フェリー公式サイト
                <ArrowTopRightOnSquareIcon class="inline-block size-4" />
              </a>
              をご確認ください
            </td>
          </tr>
        </FareClassTable>

        <ul class="text-xs">
          <li>
            車輌運賃には運転手1名分のスタンダード運賃が含まれております。同乗者様に関しましては、別途旅客運賃が人数分必要となります。
          </li>
          <li>車輌の長さは、積荷を含む全長とします。</li>
          <li>
            軽自動車とは、排気量660cc以下で車長4m未満の車輌（自動車検査証の自動車種別に「軽自動車」と記載された車輌）を指します。ただし、けん引や積荷のはみ出し等により規格を超える車長等になった場合には、車長に応じた運賃を適用いたします。
          </li>
          <li>
            車輌の幅が積荷を含んで2.5mを超える場合は、その超える幅25cmごとに１割運賃が加算されます。
          </li>
          <li>
            けん引自動車は連結した状態における全長の運賃を適用いたします。
          </li>
          <li>
            キャタピラ、ロードローラー、危険物（火薬類を除く）を積載した車輌は運賃が2倍となります。また、危険物（火薬類に限る）を積載した車輌は、運賃が4倍となります。ただし、積載できない場合もありますので事前にお問い合わせください。
          </li>
          <li>
            車輌運賃割引･割増後の端数処理については、100円未満の端数は50円以上切り上げ、50円未満切り捨てとなります。
          </li>
        </ul>
      </div>

      <div class="space-y-4">
        <FareHeading title="特殊手荷物運賃" show-unit />

        <FareClassTable heading="区分" :rows="fare.specialBaggage" />

        <ul class="text-xs">
          <li>
            屋根付及び側車付きの自動二輪、トライクは特殊手荷物
            サイドカー・トライク運賃を適用いたします。
          </li>
        </ul>
      </div>

      <div class="space-y-4">
        <FareHeading title="その他運賃・料金" show-unit />

        <FareFeeTable :rows="fare.baggage" />

        <ul>
          <li class="text-xs">
            「受託手荷物」の大きさは3辺の長さの和が2メートル以下かつ30kg以下のものとなります。
          </li>
          <li class="text-xs">
            「小荷物」は3辺の長さの和が2メートル以下かつ30kg以下の物品のみであり、1回につき5個までとなります。
          </li>
        </ul>

        <FareFeeTable :rows="fare.dogRoom" />

        <ul>
          <li class="text-xs">
            ドッグルームは、部屋使用料のほか、車輌・旅客運賃が別途必要です。
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ArrowTopRightOnSquareIcon } from '@heroicons/vue/24/outline';

import type { SeiranFare } from '~/constants/seiran_fares';

interface Props {
  fare: SeiranFare;
}

defineProps<Props>();
</script>
