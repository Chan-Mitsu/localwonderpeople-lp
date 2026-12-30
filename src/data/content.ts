import { VOL1_TRANSCRIPT, VOL2_TRANSCRIPT, type EpisodeTranscript } from './transcripts';

export const MEDIA_ASSETS = {
  keyVisual: {
    src: '/assets/aistudio/________________78af1735.jpg',
    alt: 'ゆめのたね放送局『ローカル・ワンダー・ピープル』ゲスト出演キービジュアル（北澤光弘、蒲谷真美、土佐嘉胤）',
    width: 1672,
    height: 941,
  },
  studioRecording: {
    src: '/assets/aistudio/1795443645215_983260a9.jpg',
    alt: 'ゆめのたね放送局スタジオでミキシング卓越しに収録する北澤光弘、蒲谷真美、土佐嘉胤',
    width: 960,
    height: 1706,
  },
  studioPortrait: {
    src: '/assets/aistudio/IMG_20261123_182427715_ef8439bd.jpg',
    alt: 'ゆめのたね放送局のロゴ前での記念撮影（後列左から蒲谷真美、土佐嘉胤、前列に北澤光弘）',
    width: 3456,
    height: 4608,
  },
} as const;

export interface ArchiveEpisode {
  id: string;
  anchorId: string;
  label: string;
  title: string;
  url: string;
  caption: string;
  transcript?: EpisodeTranscript;
}

export const ARCHIVE_EPISODES: ArchiveEpisode[] = [
  {
    id: 'vol1',
    anchorId: 'archive-vol1',
    label: 'ARCHIVE VOL.1',
    title: '日台交流フェスタ振り返りトーク｜アーカイブ Vol.1',
    url: 'https://files.yumenotane.jp/podcast/12-1-2_localwonderpeople_20261123.mp3',
    caption: '再生ボタンを押して、当日のトークをお楽しみください。',
    transcript: VOL1_TRANSCRIPT,
  },
  {
    id: 'vol2',
    anchorId: 'archive-vol2',
    label: 'ARCHIVE VOL.2',
    title: '日台交流フェスタ振り返りトーク｜アーカイブ Vol.2',
    url: 'https://files.yumenotane.jp/podcast/12-3-4_localwonderpeople_20261123.mp3',
    caption: '再生ボタンを押して、当日のトークをお楽しみください。',
    transcript: VOL2_TRANSCRIPT,
  },
];

export interface EventHighlight {
  cardNumber: string;
  visualType: 'arena' | 'stage' | 'community';
  title: string;
  description: string;
}

export const EVENT_HIGHLIGHTS: EventHighlight[] = [
  {
    cardNumber: 'CARD 01',
    visualType: 'arena',
    title: 'TEAM TAKAHASHI RYO',
    description:
      'よみがえり公式アンバサダー・高橋諒選手率いる「チーム高橋諒」による大迫力のエキシビジョンマッチ。',
  },
  {
    cardNumber: 'CARD 02',
    visualType: 'stage',
    title: 'STAGE & PERFORMANCE',
    description:
      'ラジオ番組のパーソナリティでもある土佐嘉胤氏、蒲谷真美氏がステージパフォーマンスの司会MCを担当。',
  },
  {
    cardNumber: 'CARD 03',
    visualType: 'community',
    title: 'CONNECTION & COMMUNITY',
    description:
      '会場で生まれた出会い、交流、感動。そして人と人とのつながりを実感した瞬間。',
  },
];

export interface CastSocialLink {
  id: 'instagram' | 'threads' | 'x';
  label: string;
  url: string;
}

export interface CastMember {
  role: string;
  name: string;
  description: string;
  socialLinks?: CastSocialLink[];
}

export const CAST_MEMBERS: CastMember[] = [
  {
    role: 'GUEST',
    name: '北澤 光弘',
    description:
      '番組『ローカル・ワンダー・ピープル』のゲストとして出演。日台交流フェスタの振り返りを通じて、チーム高橋諒の企画・演出の舞台裏や人と人とのつながりについて語りました。',
    socialLinks: [
      {
        id: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/i_am_chan_mitsu/',
      },
      {
        id: 'threads',
        label: 'Threads',
        url: 'https://www.threads.com/@i_am_chan_mitsu',
      },
      {
        id: 'x',
        label: 'X',
        url: 'https://x.com/chan_mitsu_ch',
      },
    ],
  },
  {
    role: 'PERSONALITY',
    name: '土佐 嘉胤',
    description:
      '『ローカル・ワンダー・ピープル』のパーソナリティ。日台交流フェスタではステージパフォーマンスの司会MCも担当。',
  },
  {
    role: 'PERSONALITY',
    name: '蒲谷 真美',
    description:
      '『ローカル・ワンダー・ピープル』のパーソナリティ。日台交流フェスタではステージパフォーマンスの司会MCも担当。',
  },
];

export const PROGRAM_PRINCIPLES = [
  {
    index: '01',
    text: '知る・つながる・参画する！',
  },
  {
    index: '02',
    text: '楽しく・ゆるやかで・エネルギーは最大に！',
  },
  {
    index: '03',
    text: '自助（インフォーマル・ファースト）→互助→公助',
  },
] as const;

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@helpman_yoshitane',
    url: 'https://www.instagram.com/helpman_yoshitane/',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'yoshitane.tosa',
    url: 'https://www.facebook.com/yoshitane.tosa',
  },
] as const;
