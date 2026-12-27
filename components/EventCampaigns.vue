<template>
  <PageSection id="campaigns">
    <template #header>キャンペーン</template>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <CampaignCard
        v-for="(campaign, i) in campaigns"
        :key="i"
        :img-src="campaign.imgSrc"
        :title="campaign.title"
        :description="campaign.description"
        :meta="campaign.meta"
        :href="campaign.href"
      />
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
// NOTE: assets/ の画像はファイル名にハッシュが付き、ブラウザに長くキャッシュされる
import superUmiwari from '~/assets/images/super_umiwari.png';
import umiwariDrivePlus from '~/assets/images/tsugarukaikyo_umiwari_drive_plus_2023.jpg';
import umiwariWalk from '~/assets/images/tsugarukaikyo_umiwari_walk_2023.jpg';

// refs
const campaigns = ref([
  {
    imgSrc: superUmiwari,
    title: 'マイカーで少人数の旅に「スーパー海割」',
    description:
      '【2027年3月31日乗船分まで】普通車16,000円、軽自動車14,000円（片道・運転者1名を含む）。同乗者は大人2,500円、小児1,250円の追加料金でご乗船可能です。【2027年4月1日乗船分から】普通車22,000円、軽自動車18,000円、同乗者は大人4,000円、小児2,000円です（WEB予約のみ）。スタンダード限定、各便先着順。WEB予約のカード払いは2日前、WEB予約のコンビニ払いと電話予約は5日前まで受付。',
    meta: ['津軽海峡フェリー'],
    href: 'https://www.tsugarukaikyo.co.jp/plan/umiwari/superumiwari/',
  },
  {
    imgSrc: umiwariDrivePlus,
    title: 'おトクに乗船！WEB予約限定プラン「海割ドライブ プラス」',
    description:
      '車1台とドライバーを含め最大8名まで（車の定員以内）の定額運賃です。【2027年3月31日乗船分まで】乗用車22,000円、軽自動車17,000円（片道、5日前まで受付）。【2027年4月1日乗船分から】乗用車27,000円、軽自動車22,500円（片道、カード払いは2日前、コンビニ払いは5日前まで受付）。差額をプラスで上等級アップグレードも可能です。',
    meta: ['津軽海峡フェリー'],
    href: 'https://www.tsugarukaikyo.co.jp/plan/umiwari/umiwaridriveplus/',
  },
  {
    imgSrc: umiwariWalk,
    title: '徒歩でおトクに乗船！WEB予約限定プラン「海割ウォーク」',
    description:
      '徒歩（バイク・自転車の同伴可）で乗船する方向けの定額運賃です。【2027年3月31日乗船分まで】大人4,000円、小児2,000円（片道、5日前まで受付）。【2027年4月1日乗船分から】大人5,000円、小児2,500円（片道、カード払いは2日前、コンビニ払いは5日前まで受付）。差額をプラスで上等級アップグレードも可能です。',
    meta: ['津軽海峡フェリー'],
    href: 'https://www.tsugarukaikyo.co.jp/plan/umiwari/umiwariwalk/',
  },
]);
</script>
