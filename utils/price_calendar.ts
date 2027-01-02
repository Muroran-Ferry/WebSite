import { cdate } from 'cdate';

import type { PriceSchedule } from '~/schemas/price_schedule_schema';

// 日付はすべて YYYY-MM-DD の文字列。そのまま比べれば前後が分かる

/**
 * カレンダーに出す期間（前の月の初めから、5か月後の月末か日程の最後の日まで）
 */
export const getCalendarPeriod = (
  today: string,
  priceSchedules: PriceSchedule[]
) => {
  const start = cdate(today).prev('month').startOf('month');
  const end = cdate(today).add(5, 'month').endOf('month').format('YYYY-MM-DD');
  const lastDate = priceSchedules
    .map(({ endDate }) => endDate)
    .sort()
    .at(-1);

  return {
    start: start.format('YYYY-MM-DD'),
    end: lastDate && end < lastDate ? end : (lastDate ?? ''),
  };
};

/**
 * 期間に含まれる月の初めの日
 */
export const getMonths = (start: string, end: string) => {
  const months: string[] = [];
  let month = cdate(start).startOf('month');
  while (month.format('YYYY-MM-DD') <= end) {
    months.push(month.format('YYYY-MM-DD'));
    month = month.next('month');
  }
  return months;
};

/**
 * 1か月の日付を、日曜始まりの週ごとに分ける（月の外は undefined）
 */
export const getWeeks = (month: string) => {
  const first = cdate(month).startOf('month');
  const last = first.endOf('month');
  const days: (string | undefined)[] = Array.from({
    length: first.toDate().getDay(),
  });
  for (let date = first; date <= last; date = date.next('day')) {
    days.push(date.format('YYYY-MM-DD'));
  }
  while (days.length % 7 !== 0) {
    days.push(undefined);
  }

  const weeks: (string | undefined)[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
};

/**
 * その日の運賃の区分（A・B・C）
 */
export const findPriceClass = (
  date: string,
  priceSchedules: PriceSchedule[]
) => {
  return priceSchedules.find(({ startDate, endDate }) => {
    return startDate <= date && date <= endDate;
  })?.priceClass;
};
