export const site = {
  name: 'toki224',
  description: 'toki224のポートフォリオサイト。制作したWebアプリや、使っている技術、活動の記録を紹介します。',
  github: 'https://github.com/toki224',
};

interface SkillGroup {
  group: string;
  about: string;
  /**
   * icon: public/icons/ のファイル名（拡張子なし）。なければ頭文字を表示
   * works: src/content/works/ のファイル名（拡張子なし）。なければ省略
   */
  items: { name: string; icon?: string; works?: string[] }[];
}

export const skills: SkillGroup[] = [
  {
    group: '言語',
    about: 'Webページやアプリを書くための言葉',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript', works: ['travel-map', 'kikkake-trip', 'morning-dashboard'] },
      { name: 'PHP', icon: 'php' },
      { name: 'Python', icon: 'python' },
      { name: 'Swift', icon: 'swift', works: ['kikkake-trip'] },
    ],
  },
  {
    group: 'フレームワーク・ライブラリなど',
    about: 'アプリの土台になるもの',
    items: [
      { name: 'React', icon: 'react', works: ['travel-map', 'morning-dashboard'] },
      { name: 'React Native', icon: 'react', works: ['kikkake-trip'] },
      { name: 'Expo', works: ['kikkake-trip'] },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Flask', icon: 'flask' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', works: ['morning-dashboard'] },
      { name: 'Leaflet', works: ['travel-map'] },
    ],
  },
  {
    group: 'データベース',
    about: 'データを保存して、取り出すためのもの',
    items: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'PostgreSQL', icon: 'postgresql', works: ['morning-dashboard'] },
      { name: 'Supabase', icon: 'supabase', works: ['morning-dashboard'] },
    ],
  },
  {
    group: '開発ツール',
    about: 'コードを書いて、管理するための道具',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker', icon: 'docker' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Vite', icon: 'vite', works: ['travel-map', 'morning-dashboard'] },
      { name: 'Vitest', icon: 'vitest', works: ['morning-dashboard'] },
    ],
  },
  {
    group: 'デザイン・3D',
    about: '画面のデザインや、立体の表現に使う道具',
    items: [{ name: 'Figma', icon: 'figma' }, { name: 'Blender', icon: 'blender' }, { name: 'Unreal Engine', icon: 'unreal' }],
  },
  {
    group: 'クラウド',
    about: 'インターネット上でアプリを動かす場所',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Cloudflare Workers', icon: 'workers', works: ['kikkake-trip'] },
    ],
  },
];

export const history = [
  { date: '2026年', text: 'きっかけトリップとmorning-dashboardの制作を開始' },
  { date: '2025年', text: 'Travel Mapを制作' },
];
