// お知らせを返す
// 配信元はブラウザからの直接の取得を断る（403）ため、サーバー側で取得する
export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event);
  return $fetch<unknown>(config.public.ANNOUNCEMENT_API_URL);
});
