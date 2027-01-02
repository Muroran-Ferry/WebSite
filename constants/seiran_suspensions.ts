/** 運休の期間（出発日、両端を含む） */
export interface SuspensionPeriod {
  /** YYYY-MM-DD */
  start: string;
  /** YYYY-MM-DD */
  end: string;
  /** 運航が始まる日の時刻など（時刻表の下の表に出す） */
  resumeNote?: string;
}

export interface SeiranSuspension {
  /** 運航状況の欄に出す名前 */
  name: string;
  /** 時刻表の下の表に出す見出し */
  title: string;
  fromMuroran: SuspensionPeriod;
  fromAomori: SuspensionPeriod;
}

/**
 * 青蘭航路の運休
 *
 * 運航状況の欄と、時刻表の下の表の両方に使う。終わった運休の表は、翌日から自動で出なくなる
 *
 * 公式サイトの運航状況は、計画運休の日も「平常運航」のままなので、サイト側で補う
 *
 * 出典: 津軽海峡フェリー「室蘭～青森航路 時刻表」（2027年1月1日確認）
 * https://www.tsugarukaikyo.co.jp/service/timetable/muroran-aomori/
 */
export const seiranSuspensions: SeiranSuspension[] = [
  {
    name: '年末年始の運休',
    title: '年末年始の運休',
    fromMuroran: { start: '2026-12-29', end: '2027-01-03' },
    fromAomori: { start: '2026-12-30', end: '2027-01-04' },
  },
  {
    name: '船舶検査の運休',
    title: '船舶法定検査による運休',
    fromMuroran: { start: '2027-03-28', end: '2027-04-09' },
    fromAomori: {
      start: '2027-03-29',
      end: '2027-04-09',
      resumeNote: '10:45発',
    },
  },
];
