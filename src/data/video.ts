export interface VideoItem {
  title: string;
  description: string;
  platform: 'bilibili' | 'youtube';
  size: 'lg' | 'md' | 'sm';
  url: string;
  cta: string;
}

export const videos: VideoItem[] = [
  {
    title: '代表作视频标题一',
    description: '一句话介绍这期视频的核心看点、制作背景或亮点内容。',
    platform: 'bilibili',
    size: 'lg',
    url: 'https://www.bilibili.com/video/你的BV号1',
    cta: '前往 B 站观看 →',
  },
  {
    title: 'Featured Video Title #2',
    description: '这里写 YouTube 代表作的简介、剪辑思路或演示内容。',
    platform: 'youtube',
    size: 'lg',
    url: 'https://www.youtube.com/watch?v=你的视频ID1',
    cta: '在 YouTube 观看 →',
  },
  {
    title: '趣味折腾 / 实况精选',
    description: '记录一次有意思的尝试或高能瞬间，欢迎弹幕互动。',
    platform: 'bilibili',
    size: 'md',
    url: 'https://www.bilibili.com/video/你的BV号2',
    cta: '点击播放 →',
  },
  {
    title: 'Showcase & Highlights',
    description: '精选合集或海外频道同步发布的热门视频片段。',
    platform: 'youtube',
    size: 'md',
    url: 'https://www.youtube.com/watch?v=你的视频ID2',
    cta: 'Watch Now →',
  },
  {
    title: '短片 / 小彩蛋投稿',
    description: '轻松简短的日常整活或技术小演示。',
    platform: 'bilibili',
    size: 'sm',
    url: 'https://www.bilibili.com/video/你的BV号3',
    cta: '去看看 →',
  },
  {
    title: 'Mini Clip / Devlog',
    description: '开发日常随手记或短小精悍的演示视频。',
    platform: 'youtube',
    size: 'sm',
    url: 'https://www.youtube.com/watch?v=你的视频ID3',
    cta: 'Open →',
  },
];