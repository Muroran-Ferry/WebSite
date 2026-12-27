/**
 * 青蘭航路（室蘭～青森）の運賃
 *
 * 出典: 津軽海峡フェリー「室蘭～青森航路 運賃」
 * https://www.tsugarukaikyo.co.jp/service/fare/muroran-aomori/
 * （2026年12月26日確認）
 */

/** A期間・B期間・C期間の順の運賃（円・税込） */
export type ClassFares = [number, number, number];

export interface FareRow {
  label: string;
  note?: string;
  fares: ClassFares;
}

export interface FeeRow {
  label: string;
  note?: string;
  fee: number;
}

export interface SeiranFare {
  id: string;
  title: string;
  adult: FareRow[];
  driverUpgrade: FareRow[];
  student: FareRow[];
  vehicle: FareRow[];
  specialBaggage: FareRow[];
  baggage: FeeRow[];
  dogRoom: FeeRow[];
}

export const seiranFares: SeiranFare[] = [
  {
    id: 'until-20270331',
    title: '2027年3月31日乗船分まで',
    adult: [
      { label: 'スイート', fares: [13230, 14500, 15900] },
      {
        label: 'ファースト/ファースト(わんこ同伴)',
        fares: [10690, 11700, 12820],
      },
      { label: 'コンフォートシングル', fares: [8140, 8900, 9740] },
      { label: 'ビューシート', fares: [6870, 7500, 8200] },
      { label: 'スタンダード', fares: [5590, 6100, 6660] },
    ],
    driverUpgrade: [
      { label: 'スイート', fares: [7640, 8400, 9240] },
      {
        label: 'ファースト/ファースト(わんこ同伴)',
        fares: [5100, 5600, 6160],
      },
      { label: 'コンフォートシングル', fares: [2550, 2800, 3080] },
      { label: 'ビューシート', fares: [1280, 1400, 1540] },
    ],
    student: [{ label: 'スタンダード', fares: [5040, 5490, 6000] }],
    vehicle: [
      { label: '軽自動車', fares: [20990, 22900, 25000] },
      { label: '6m未満', fares: [26450, 28900, 31600] },
    ],
    specialBaggage: [
      { label: '自転車', fares: [2730, 3000, 3300] },
      {
        label: '原動機付自転車',
        note: '（125cc以下）',
        fares: [5450, 6000, 6600],
      },
      { label: 'バイク', note: '（750cc未満）', fares: [7270, 8000, 8800] },
      { label: 'バイク', note: '（750cc以上）', fares: [9090, 10000, 11000] },
      { label: 'サイドカー・トライク', fares: [16820, 18500, 20350] },
    ],
    baggage: [
      { label: '受託手荷物', note: '（30kg以下）', fee: 1200 },
      { label: '小荷物', note: '（10kg以下）', fee: 1000 },
      { label: '小荷物', note: '（10kgを超え20kg以下）', fee: 1200 },
      { label: '小荷物', note: '（20kgを超え30kg以下）', fee: 1400 },
    ],
    dogRoom: [{ label: 'ドッグルーム利用料', fee: 1700 }],
  },
  {
    id: 'from-20270401',
    title: '2027年4月1日乗船分から（運賃改定後）',
    adult: [
      { label: 'スイート', fares: [16000, 17000, 19000] },
      {
        label: 'ファースト/ファースト(わんこ同伴)',
        fares: [12500, 13500, 15500],
      },
      { label: 'コンフォートシングル', fares: [9500, 10500, 12500] },
      { label: 'ビューシート', fares: [8000, 8500, 9500] },
      { label: 'スタンダード', fares: [6500, 7000, 8000] },
    ],
    driverUpgrade: [
      { label: 'スイート', fares: [9500, 10000, 11000] },
      {
        label: 'ファースト/ファースト(わんこ同伴)',
        fares: [6000, 6500, 7500],
      },
      { label: 'コンフォートシングル', fares: [3000, 3500, 4500] },
      { label: 'ビューシート', fares: [1500, 1500, 1500] },
    ],
    student: [{ label: 'スタンダード', fares: [5850, 6300, 7200] }],
    vehicle: [
      { label: '軽自動車', fares: [25000, 27000, 30000] },
      { label: '6m未満', fares: [30000, 32000, 35000] },
    ],
    specialBaggage: [
      { label: '自転車', fares: [3000, 3500, 4000] },
      {
        label: '原動機付自転車・バイク',
        note: '（排気量を問わず同額）',
        fares: [10000, 12000, 14000],
      },
      { label: 'サイドカー・トライク', fares: [17500, 19000, 20500] },
    ],
    baggage: [
      { label: '受託手荷物', note: '（30kg以下）', fee: 2000 },
      { label: '小荷物', note: '（30kg以下）', fee: 2000 },
    ],
    dogRoom: [{ label: 'ドッグルーム利用料', fee: 2000 }],
  },
];
