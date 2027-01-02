import type {
  SeiranSuspension,
  SuspensionPeriod,
} from '~/constants/seiran_suspensions';

export interface SuspensionRow {
  /** 出発日（期間なら開始日と終了日） */
  dates: string[];
  fromMuroran: string;
  fromAomori: string;
}

const ONE_DAY = 24 * 60 * 60 * 1000;

/**
 * 運休の最初の日と最後の日（早く始まる便から、遅く終わる便まで）
 */
const getWholePeriod = ({ fromMuroran, fromAomori }: SeiranSuspension) => {
  const [start] = [fromMuroran.start, fromAomori.start].sort();
  const [end] = [fromMuroran.end, fromAomori.end].sort().reverse();
  return { start, end };
};

/**
 * 運休が終わったかどうか（遅く終わる便の、最後の日の翌日から）
 *
 * @param today 日本時間の今日（YYYY-MM-DD）
 */
export const isFinished = (suspension: SeiranSuspension, today: string) => {
  return getWholePeriod(suspension).end < today;
};

/**
 * 1/4（月）の形にする
 */
const formatDate = (date: string) => {
  const day = new Date(date);
  const weekday = '日月火水木金土'[day.getUTCDay()];
  return `${day.getUTCMonth() + 1}/${day.getUTCDate()}（${weekday}）`;
};

const getStatusText = (
  { start, end, resumeNote }: SuspensionPeriod,
  date: string
) => {
  if (start <= date && date <= end) {
    return '運休';
  }
  return resumeNote && end < date ? `運航（${resumeNote}）` : '運航';
};

/**
 * 表の見出し
 *
 * 例: 年末年始の運休（2026年12月29日～2027年1月4日）
 */
export const getSuspensionTitle = (suspension: SeiranSuspension) => {
  const { start, end } = getWholePeriod(suspension);
  const [startYear, startMonth, startDay] = start.split('-').map(Number);
  const [endYear, endMonth, endDay] = end.split('-').map(Number);
  const endYearText = startYear === endYear ? '' : `${endYear}年`;
  return `${suspension.title}（${startYear}年${startMonth}月${startDay}日～${endYearText}${endMonth}月${endDay}日）`;
};

/**
 * 表の行
 *
 * 運休の最初の日から、両方の便が運航に戻る日までを、同じ状況が続く期間ごとにまとめる
 */
export const getSuspensionRows = (
  suspension: SeiranSuspension
): SuspensionRow[] => {
  const { start, end } = getWholePeriod(suspension);
  const periods: {
    start: string;
    end: string;
    fromMuroran: string;
    fromAomori: string;
  }[] = [];

  for (
    let time = Date.parse(start);
    time <= Date.parse(end) + ONE_DAY;
    time += ONE_DAY
  ) {
    const date = new Date(time).toISOString().slice(0, 10);
    const fromMuroran = getStatusText(suspension.fromMuroran, date);
    const fromAomori = getStatusText(suspension.fromAomori, date);
    const last = periods.at(-1);
    if (last?.fromMuroran === fromMuroran && last.fromAomori === fromAomori) {
      last.end = date;
    } else {
      periods.push({ start: date, end: date, fromMuroran, fromAomori });
    }
  }

  return periods.map(({ start, end, fromMuroran, fromAomori }) => ({
    dates:
      start === end
        ? [formatDate(start)]
        : [formatDate(start), `～${formatDate(end)}`],
    fromMuroran,
    fromAomori,
  }));
};
