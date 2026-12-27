/**
 * サイトのデータを Cloudflare の KV から読む
 * KV には、別の Worker が 5 分ごとにスプレッドシートと運航状況を読んで書いている
 */
export const getSiteData = async (key: string): Promise<unknown> => {
  const data = await useStorage('siteData').getItem(key);
  if (data === null) {
    throw createError({
      statusCode: 503,
      message: `Site data "${key}" is not available`,
    });
  }
  return data;
};
