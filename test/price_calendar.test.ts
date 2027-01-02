import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { holidaySchema } from '~/schemas/holiday_schema';
import { priceScheduleSchema } from '~/schemas/price_schedule_schema';
import {
  findPriceClass,
  getCalendarPeriod,
  getMonths,
  getWeeks,
} from '~/utils/price_calendar';
import { getToday } from '~/utils/today';

const priceSchedules = priceScheduleSchema.array().parse([
  { startDate: '2027-01-05', endDate: '2027-04-22', priceClass: 'A' },
  { startDate: '2027-04-23', endDate: '2027-05-05', priceClass: 'C' },
  { startDate: '2027-05-06', endDate: '2027-05-31', priceClass: 'A' },
]);

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

// 見る人の端末やサーバーの時差が違っても、同じ結果になること
describe.each(['Asia/Tokyo', 'UTC', 'America/Los_Angeles'])('%s', (tz) => {
  beforeEach(() => {
    vi.stubEnv('TZ', tz);
  });

  it('時差の設定が効いている', () => {
    expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe(tz);
  });

  it('日付は時差でずれない', () => {
    expect(priceSchedules[1]).toEqual({
      startDate: '2027-04-23',
      endDate: '2027-05-05',
      priceClass: 'C',
    });
  });

  it('今日は日本時間で決まる', () => {
    vi.useFakeTimers();
    vi.setSystemTime('2027-01-01T14:59:59Z');
    expect(getToday()).toBe('2027-01-01');
    vi.setSystemTime('2027-01-01T15:00:00Z');
    expect(getToday()).toBe('2027-01-02');
  });

  it('前の月から5か月後までを出す', () => {
    const schedules = [
      { startDate: '2027-01-01', endDate: '2027-12-31', priceClass: 'A' },
    ];
    const { start, end } = getCalendarPeriod('2027-01-02', schedules);
    expect([start, end]).toEqual(['2026-12-01', '2027-06-30']);
    expect(getMonths(start, end)).toEqual([
      '2026-12-01',
      '2027-01-01',
      '2027-02-01',
      '2027-03-01',
      '2027-04-01',
      '2027-05-01',
      '2027-06-01',
    ]);
  });

  it('日程が先に終わるなら、その日までを出す', () => {
    const { start, end } = getCalendarPeriod('2027-01-02', priceSchedules);
    expect([start, end]).toEqual(['2026-12-01', '2027-05-31']);
    expect(getMonths(start, end).at(-1)).toBe('2027-05-01');
  });

  it('日程が日付順に並んでいなくても、最後の日までを出す', () => {
    const { end } = getCalendarPeriod('2027-01-02', [
      priceSchedules[2],
      priceSchedules[0],
      priceSchedules[1],
    ]);
    expect(end).toBe('2027-05-31');
  });

  it('日程が1日に終わるなら、その月も出す', () => {
    expect(getMonths('2027-04-01', '2027-06-01')).toEqual([
      '2027-04-01',
      '2027-05-01',
      '2027-06-01',
    ]);
  });

  it('週は日曜から始まり、月の外は空になる', () => {
    const weeks = getWeeks('2027-01-01');
    expect(weeks).toHaveLength(6);
    expect(weeks[0]).toEqual([
      ...Array.from({ length: 5 }),
      '2027-01-01',
      '2027-01-02',
    ]);
    expect(weeks[5]).toEqual(['2027-01-31', ...Array.from({ length: 6 })]);
  });

  it('区分は期間の初めと終わりの日を含む', () => {
    expect(findPriceClass('2027-04-22', priceSchedules)).toBe('A');
    expect(findPriceClass('2027-04-23', priceSchedules)).toBe('C');
    expect(findPriceClass('2027-05-05', priceSchedules)).toBe('C');
    expect(findPriceClass('2027-05-06', priceSchedules)).toBe('A');
    expect(findPriceClass('2027-06-01', priceSchedules)).toBeUndefined();
  });

  it('最初の期間より前の日は、区分を出さない', () => {
    expect(findPriceClass('2027-01-04', priceSchedules)).toBeUndefined();
  });
});

it('日程がなければカレンダーを出さない', () => {
  const { start, end } = getCalendarPeriod('2027-01-02', []);
  expect(start <= end).toBe(false);
});

it('2025/1/1 の形も YYYY-MM-DD にそろえる', () => {
  expect(holidaySchema.parse({ date: '2025/1/1', name: '元日' }).date).toBe(
    '2025-01-01'
  );
});

it.each(['', '2027-02-31', '未定', '2027-04'])(
  '日付でない値は受け付けない: %s',
  (date) => {
    expect(holidaySchema.safeParse({ date, name: '' }).success).toBe(false);
  }
);
