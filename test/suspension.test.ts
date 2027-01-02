import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { SeiranSuspension } from '~/constants/seiran_suspensions';
import { getSuspensionRows, getSuspensionTitle } from '~/utils/suspension';

const newYear: SeiranSuspension = {
  name: '年末年始の運休',
  title: '年末年始の運休',
  fromMuroran: { start: '2026-12-29', end: '2027-01-03' },
  fromAomori: { start: '2026-12-30', end: '2027-01-04' },
};

const inspection: SeiranSuspension = {
  name: '船舶検査の運休',
  title: '船舶法定検査による運休',
  fromMuroran: { start: '2027-03-28', end: '2027-04-09' },
  fromAomori: { start: '2027-03-29', end: '2027-04-09', resumeNote: '10:45発' },
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe.each(['Asia/Tokyo', 'UTC', 'America/Los_Angeles'])('%s', (tz) => {
  beforeEach(() => {
    vi.stubEnv('TZ', tz);
  });

  it('見出しは早く始まる便から遅く終わる便までで、年が変わるときだけ終わりの年も書く', () => {
    expect(getSuspensionTitle(newYear)).toBe(
      '年末年始の運休（2026年12月29日～2027年1月4日）'
    );
    expect(getSuspensionTitle(inspection)).toBe(
      '船舶法定検査による運休（2027年3月28日～4月9日）'
    );
  });

  it('行は同じ状況が続く期間ごとにまとまり、両方の便が運航に戻る日で終わる', () => {
    expect(getSuspensionRows(newYear)).toEqual([
      { dates: ['12/29（火）'], fromMuroran: '運休', fromAomori: '運航' },
      {
        dates: ['12/30（水）', '～1/3（日）'],
        fromMuroran: '運休',
        fromAomori: '運休',
      },
      { dates: ['1/4（月）'], fromMuroran: '運航', fromAomori: '運休' },
      { dates: ['1/5（火）'], fromMuroran: '運航', fromAomori: '運航' },
    ]);
  });

  it('運航が始まる時刻は、運休が終わった後の行にだけ付く', () => {
    expect(getSuspensionRows(inspection)).toEqual([
      { dates: ['3/28（日）'], fromMuroran: '運休', fromAomori: '運航' },
      {
        dates: ['3/29（月）', '～4/9（金）'],
        fromMuroran: '運休',
        fromAomori: '運休',
      },
      {
        dates: ['4/10（土）'],
        fromMuroran: '運航',
        fromAomori: '運航（10:45発）',
      },
    ]);
  });
});
