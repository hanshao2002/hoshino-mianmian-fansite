# -*- coding: utf-8 -*-
"""PNG/JPG → WebP 批量压缩：仅转码不缩放，保留透明度，删原图。"""
import os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'images')
total_in = total_out = count = 0
failed = []

for root, _, files in os.walk(IMG):
    for f in sorted(files):
        if not f.lower().endswith(('.png', '.jpg', '.jpeg')):
            continue
        src = os.path.join(root, f)
        dst = os.path.splitext(src)[0] + '.webp'
        try:
            im = Image.open(src)
            im.load()
            if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
                im = im.convert('RGBA')
            else:
                im = im.convert('RGB')
            im.save(dst, 'WEBP', quality=85, method=6)
            si, so = os.path.getsize(src), os.path.getsize(dst)
            total_in += si; total_out += so; count += 1
            os.remove(src)
            print(f"[{count}] {f}  {si//1024}KB → {so//1024}KB", flush=True)
        except Exception as e:
            failed.append((f, str(e)))
            print(f"FAIL {f}: {e}", flush=True)

print(f"\n完成 {count} 张：{total_in/1048576:.1f}MB → {total_out/1048576:.1f}MB "
      f"(节省 {(1-total_out/max(total_in,1))*100:.0f}%)", flush=True)
if failed:
    print("失败：", failed, flush=True)
    sys.exit(1)
