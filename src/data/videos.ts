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
    title: "PLUM MEGAMIX 3",
    description: "我做的谱子，欢迎来玩！",
    cta: "前往 B 站观看 →",
    url: "https://www.bilibili.com/video/BV1XUsH6jENB"
  },
  {
    platform: "youtube",
    size: "lg",
    badge: "YouTube",
    title: "Windflower 严判高准击破！",
    description: "by Team Olline；美炸了，音乐也很棒！",
    cta: "在 YouTube 观看 →",
    url: "https://www.youtube.com/watch?v=wfqnAH5YJ98"
  },
  {
    platform: "bilibili",
    size: "md",
    badge: "Bilibili",
    title: "Onus Regulus 完美无瑕！",
    description: "在 Discord 开直播的时候无瑕了，且 Ghostify 在场！",
    cta: "点击播放 →",
    url: "https://www.bilibili.com/video/BV1wQuU6NEH5"
  },
  {
    platform: "youtube",
    size: "md",
    badge: "YouTube",
    title: "Ethereal Momentum 完美无瑕！",
    description: "U4 完美无瑕！我的个人里程碑！",
    cta: "Watch Now →",
    url: "https://www.youtube.com/watch?v=LBgyFFEFTcA"
  },
  {
    platform: "bilibili",
    size: "sm",
    badge: "Bilibili",
    title: "新宇宙魔改谱面 T5-X 完美无瑕！",
    description: "作者真是个人才，我服了。",
    cta: "去看看 →",
    url: "https://www.bilibili.com/video/BV1Cn8E6iETK"
  },
  {
    platform: "youtube",
    size: "sm",
    badge: "YouTube",
    title: "THE STAR SYSTEM'S CALLING 严判击破！",
    description: "谱子帅飞了！",
    cta: "Open →",
    url: "https://www.youtube.com/watch?v=0j6IDll9IGI"
  }
];