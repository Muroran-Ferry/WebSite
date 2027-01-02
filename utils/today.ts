/**
 * 日本時間の今日（YYYY-MM-DD）
 *
 * 端末やサーバーの時刻の設定に左右されない
 */
export const getToday = () => {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });
};
