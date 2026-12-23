export const site = {
  name: 'toki224',
  description: 'toki224のポートフォリオサイト。制作したWebアプリや、使っている技術、活動の記録を紹介します。',
  github: 'https://github.com/toki224',
};

/** works には src/content/works/ のファイル名（拡張子なし）を書く */
export const skills: { group: string; items: { name: string; use: string; works: string[] }[] }[] = [
  {
    group: '画面をつくる',
    items: [
      { name: 'React / TypeScript', use: '画面を部品に分けて組み立てる', works: ['travel-map', 'kikkake-trip', 'morning-dashboard'] },
      { name: 'React Native / Expo', use: '位置情報を使うスマホ向けのアプリを作る', works: ['kikkake-trip'] },
      { name: 'Leaflet', use: '地図を表示して、場所を登録できるようにする', works: ['travel-map'] },
    ],
  },
  {
    group: '仕組みをつくる',
    items: [
      { name: 'Supabase', use: 'データの保存場所と、使える人の制限を用意する', works: ['morning-dashboard'] },
      { name: 'Vitest', use: 'プログラムが正しく動くかを自動で確かめる', works: ['morning-dashboard'] },
    ],
  },
];

export const history = [
  { date: '2026年', text: 'きっかけトリップとmorning-dashboardの制作を開始' },
  { date: '2025年', text: 'Travel Mapを制作' },
];

/** 合格年月が分かったら date: '2025年7月' のように足す */
export const certifications: { date?: string; text: string }[] = [{ text: '基本情報技術者試験' }];
