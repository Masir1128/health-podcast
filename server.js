const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API: podcast episodes data (easy to customize)
app.get('/api/episodes', (req, res) => {
  res.json(episodes);
});

app.get('/api/config', (req, res) => {
  res.json(siteConfig);
});

// All routes serve the SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Site Config (customize here) ─────────────────────────────────────────
const siteConfig = {
  hostName: "马扬",
  podcastName: "健康觉醒",
  tagline: "每一次呼吸，都是重生的开始",
  description: "科学、真实、有温度的健康对话。我们探索身心健康的边界，帮你找到属于自己的生命节奏。",
  socialLinks: {
    xiaohongshu: "#",
    wechat: "#",
    spotify: "#",
    apple: "#"
  }
};

// ─── Episodes Data (customize here) ───────────────────────────────────────
const episodes = [
  {
    id: 1,
    episode: "EP 01",
    title: "睡眠是最好的药",
    subtitle: "为什么7小时睡眠可以改变你的一切",
    duration: "48:32",
    date: "2024-01-15",
    category: "睡眠",
    color: "#2D6A4F",
    description: "深入探讨睡眠科学，揭示睡眠对大脑、免疫系统和情绪调节的深远影响。",
    tags: ["睡眠", "大脑健康", "恢复"]
  },
  {
    id: 2,
    episode: "EP 02",
    title: "肠道，你的第二大脑",
    subtitle: "肠脑轴如何控制你的心情与决策",
    duration: "52:18",
    date: "2024-01-22",
    category: "营养",
    color: "#E76F51",
    description: "最新肠道微生物研究揭示：你的肠道细菌正在悄悄影响你的焦虑、抑郁和幸福感。",
    tags: ["肠道健康", "微生物", "心理健康"]
  },
  {
    id: 3,
    episode: "EP 03",
    title: "冷热交替的力量",
    subtitle: "冰浴与桑拿的科学证据",
    duration: "44:07",
    date: "2024-01-29",
    category: "身体",
    color: "#264653",
    description: "从北欧传统到硅谷生物黑客，冷热疗法如何激活身体的自愈能力。",
    tags: ["冷疗", "桑拿", "恢复力"]
  },
  {
    id: 4,
    episode: "EP 04",
    title: "压力是你的盟友",
    subtitle: "重新认识皮质醇与压力反应",
    duration: "56:43",
    date: "2024-02-05",
    category: "心理",
    color: "#9B5DE5",
    description: "斯坦福心理学家的颠覆性发现：压力本身不伤害你，你对压力的看法才是关键。",
    tags: ["压力管理", "皮质醇", "心理韧性"]
  },
  {
    id: 5,
    episode: "EP 05",
    title: "禁食的隐藏密码",
    subtitle: "间歇性禁食背后的细胞自噬机制",
    duration: "61:15",
    date: "2024-02-12",
    category: "营养",
    color: "#F4A261",
    description: "诺贝尔奖得主大隅良典的细胞自噬研究，告诉我们饿一饿身体发生了什么。",
    tags: ["禁食", "自噬", "长寿"]
  },
  {
    id: 6,
    episode: "EP 06",
    title: "运动处方的精准医学",
    subtitle: "找到你身体类型对应的最优运动",
    duration: "49:28",
    date: "2024-02-19",
    category: "运动",
    color: "#2A9D8F",
    description: "基因、体型与代谢类型，如何设计专属于你的运动方案，避免过度训练的陷阱。",
    tags: ["运动科学", "个性化", "代谢"]
  }
];

app.listen(PORT, () => {
  console.log(`\n🌿 健康觉醒 Health Podcast`);
  console.log(`   Running at: http://localhost:${PORT}\n`);
});
