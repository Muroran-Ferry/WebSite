/**
 * A〜C期間の名前と色
 *
 * NOTE: クラス名を Tailwind に読ませるため、tailwind.config.ts の content に constants を入れている
 */
export const priceClasses = [
  {
    id: 'A',
    label: 'A期間',
    /** 見出し */
    headerBg: 'bg-orange-300',
    /** 日程とカレンダー */
    bg: 'bg-orange-100',
    /** 運賃表の金額 */
    fareBg: 'bg-orange-100',
  },
  {
    id: 'B',
    label: 'B期間',
    headerBg: 'bg-sky-300',
    bg: 'bg-sky-200',
    fareBg: 'bg-sky-100',
  },
  {
    id: 'C',
    label: 'C期間',
    headerBg: 'bg-lime-300',
    bg: 'bg-lime-100',
    fareBg: 'bg-lime-100',
  },
];
