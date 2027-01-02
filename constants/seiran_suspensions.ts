/**
 * 青蘭航路の運休期間（出発日、両端を含む）
 *
 * 公式サイトの運航状況は、計画運休の日も「平常運航」のままなので、サイト側で補う
 *
 * 出典: 津軽海峡フェリー「室蘭～青森航路 時刻表」（2027年1月1日確認）
 * https://www.tsugarukaikyo.co.jp/service/timetable/muroran-aomori/
 */
export const seiranSuspensions = [
  {
    name: '年末年始の運休',
    from: '室蘭発',
    start: '2026-12-29',
    end: '2027-01-03',
  },
  {
    name: '年末年始の運休',
    from: '青森発',
    start: '2026-12-30',
    end: '2027-01-04',
  },
  {
    name: '船舶検査の運休',
    from: '室蘭発',
    start: '2027-03-28',
    end: '2027-04-09',
  },
  {
    name: '船舶検査の運休',
    from: '青森発',
    start: '2027-03-29',
    end: '2027-04-09',
  },
];
