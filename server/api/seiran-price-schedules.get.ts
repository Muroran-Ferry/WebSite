// 青蘭航路の運賃の期間を返す
// 配信元はブラウザからの直接の取得を断る（403）ため、サーバー側で取得する
export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event);
  return $fetch<unknown>(config.public.SEIRAN_PRICE_SCHEDULE_API_URL);
});
