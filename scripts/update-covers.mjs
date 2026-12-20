/* ============================================================================
   翻唱封面抓取脚本
   原理：B 站接口不允许网页直接跨域访问，所以由本脚本代为抓取封面：
     1. 读取 site-data.js 的 COVERS 里所有 B 站链接（自动识别 BV 号）；
     2. 逐个请求 B 站接口拿到视频封面地址；
     3. 写到网站根目录的 covers.json，网页直接读取本地文件。

   用法（在网站根目录，也就是本文件的上一级目录执行）：
     node scripts/update-covers.mjs
   在 site-data.js 里新增/修改翻唱链接后，重新运行一次本脚本即可。
   ============================================================================ */
import { readFileSync, writeFileSync } from 'node:fs';

const siteData = readFileSync(new URL('../site-data.js', import.meta.url), 'utf8');

// 提取 COVERS 配置段（防止匹配到其它分区里偶然出现的 BV 号）
const seg = siteData.match(/COVERS:\s*\[([\s\S]*?)\]\s*,/);
if (!seg) {
  console.error('没在 site-data.js 里找到 COVERS 配置');
  process.exit(1);
}
const bvids = [...new Set([...seg[1].matchAll(/BV[0-9A-Za-z]{10}/g)].map(m => m[0]))];
if (!bvids.length) {
  console.log('COVERS 里还没有 B 站链接，写出空的 covers.json');
  writeFileSync(new URL('../covers.json', import.meta.url), '{}');
  process.exit(0);
}

const out = {};
for (const bv of bvids) {
  try {
    const r = await fetch('https://api.bilibili.com/x/web-interface/view?bvid=' + bv);
    const d = await r.json();
    if (d.code === 0 && d.data && d.data.pic) {
      out[bv] = { pic: d.data.pic, biliTitle: d.data.title };
      console.log('✓ ' + bv + ' → ' + d.data.title);
    } else {
      console.log('✗ ' + bv + ' 接口返回异常 code=' + d.code + '（检查链接是否填对/视频是否存在）');
    }
  } catch (e) {
    console.log('✗ ' + bv + ' 请求失败：' + e.message);
  }
}

writeFileSync(new URL('../covers.json', import.meta.url), JSON.stringify(out, null, 2));
console.log('\n完成：' + Object.keys(out).length + '/' + bvids.length + ' 个封面 → covers.json');
console.log('记得把 covers.json 和网站一起部署/上传。');
