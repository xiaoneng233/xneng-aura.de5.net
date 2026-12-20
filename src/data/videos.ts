export interface VideoItem {
  platform: "bilibili" | "youtube";
  size: "lg" | "md" | "sm";
  badge: string;
  title: string;
  description: string;
  cta: string;
  url: string;
}

export const VIDEOS: VideoItem[] = [
  {
    platform: "bilibili",
    size: "lg",
    badge: "Bilibili",
    title: "代表作视频标题一",
    description: "一句话介绍这期视频的核心看点、制作背景或亮点内容。",
    cta: "前往 B 站观看 →",
    url: "https://www.bilibili.com/video/你的BV号1"
  },
  {
    platform: "youtube",
    size: "lg",
    badge: "YouTube",
    title: "Featured Video Title #2",
    description: "这里写 YouTube 代表作的简介、剪辑思路或演示内容。",
    cta: "在 YouTube 观看 →",
    url: "https://www.youtube.com/watch?v=你的视频ID1"
  },
  {
    platform: "bilibili",
    size: "md",
    badge: "Bilibili",
    title: "趣味折腾 / 实况精选",
    description: "记录一次有意思的尝试或高能瞬间，欢迎弹幕互动。",
    cta: "点击播放 →",
    url: "https://www.bilibili.com/video/你的BV号2"
  },
  {
    platform: "youtube",
    size: "md",
    badge: "YouTube",
    title: "Showcase & Highlights",
    description: "精选合集或海外频道同步发布的热门视频片段。",
    cta: "Watch Now →",
    url: "https://www.youtube.com/watch?v=你的视频ID2"
  },
  {
    platform: "bilibili",
    size: "sm",
    badge: "Bilibili",
    title: "短片 / 小彩蛋投稿",
    description: "轻松简短的日常整活或技术小演示。",
    cta: "去看看 →",
    url: "https://www.bilibili.com/video/你的BV号3"
  },
  {
    platform: "youtube",
    size: "sm",
    badge: "YouTube",
    title: "Mini Clip / Devlog",
    description: "开发日常随手记或短小精悍的演示视频。",
    cta: "Open →",
    url: "https://www.youtube.com/watch?v=你的视频ID3"
  }
];