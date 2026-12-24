// 定时抓取主播 B 站公开数据，写入 data.json
// 由 GitHub Actions 每 24 小时运行一次；也可本地手动执行：node scripts/update-stats.mjs
import { writeFileSync } from 'node:fs';

const UID = 342002921; // 主播 B 站 UID（空间网址 space.bilibili.com/ 后面的数字）
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Referer': `https://space.bilibili.com/${UID}`,
};

async function getJson(url, name) {
  const r = await fetch(url, { headers: HEADERS });
  if (!r.ok) throw new Error(`${name} 请求失败：HTTP ${r.status}`);
  const j = await r.json();
  if (j.code !== 0) throw new Error(`${name} 返回错误：${j.message}`);
  return j.data;
}

const stat = await getJson(`https://api.bilibili.com/x/relation/stat?vmid=${UID}`, '粉丝数');
const nav = await getJson(`https://api.bilibili.com/x/space/navnum?mid=${UID}`, '投稿数');

const out = {
  followers: stat.follower,      // 粉丝数
  videos: nav.video,             // 投稿数
  updatedAt: new Date().toISOString(),
};

writeFileSync(new URL('../data.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log('data.json 已更新：', out);
