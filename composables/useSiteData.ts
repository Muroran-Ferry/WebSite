import type { z } from 'zod';

/**
 * サイトのデータ（お知らせ・祝日など）の一覧を取得し、形を確かめて返す
 *
 * サイト内の移動では、データが届く前に表示が始まるので、isLoading で待っていることを伝える
 *
 * @param url server/api の URL
 * @param schema 1件分の形
 * @param name ログに出す名前
 */
export const useSiteData = async <T extends z.ZodTypeAny>(
  url: string,
  schema: T,
  name: string
) => {
  const request = useLazyFetch<unknown>(url);
  const { data, status } = request;

  /**
   * 確かめた結果（届く前は undefined）
   */
  const result = computed(() => {
    if (!data.value && ['idle', 'pending'].includes(status.value)) {
      return undefined;
    }

    const parsed = schema.array().safeParse(data.value);
    if (!parsed.success) {
      console.error(`${name}の取得に失敗しました:`, parsed.error);
    }
    return parsed;
  });

  /**
   * 一覧（届く前と、取得できなかったときは空）
   */
  const items = computed((): z.output<T>[] => result.value?.data ?? []);

  /**
   * 読み込み中かどうか（取得できなかったあとの取り直しも含む）
   */
  const isLoading = computed(() => {
    return (
      !result.value || (!result.value.success && status.value === 'pending')
    );
  });

  /**
   * 取得できなかったかどうか
   */
  const isFailed = computed(() => {
    return !isLoading.value && !result.value?.success;
  });

  await request;

  return { items, isLoading, isFailed };
};
