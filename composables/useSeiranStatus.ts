import { seiranStatus } from '~/schemas/seiran_status';
import type { SeiranStatus } from '~/schemas/seiran_status';

/**
 * 青蘭航路の運航状況を取得する（表示中は2分ごとに取り直す）
 */
export const useSeiranStatus = () => {
  const config = useRuntimeConfig();

  const status = ref({
    loading: false,
    data: null as SeiranStatus | null,
  });

  const fetchStatus = async () => {
    try {
      status.value.loading = true;
      const data = await $fetch(config.public.SEIRAN_STATUS_API_URL);
      status.value.data = seiranStatus.parse(data);
    } catch (error) {
      status.value.data = null;
      console.error(error);
    } finally {
      status.value.loading = false;
    }
  };

  let timer: number | undefined;

  // NOTE: 最初の取得を待たずに始める。待つと、その間に別のページへ移ったときに止められない
  onMounted(() => {
    fetchStatus();
    timer = window.setInterval(fetchStatus, 1000 * 60 * 2);
  });

  onUnmounted(() => {
    window.clearInterval(timer);
  });

  return status;
};
