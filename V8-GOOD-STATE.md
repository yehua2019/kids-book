# Kids Book v8-good 记录点

- 日期：2027-01-01（Leo 确认布局好）
- 线上 URL：https://yehua2019.github.io/kids-book/?v=8
- 仓库：yehua2019/kids-book（main 源码 + gh-pages 静态站）
- 书目：32 本（原5 + 亡羊补牢 + 孔融让梨/夸父逐日/后羿射日 + backup new_added 23本）
- 布局：移动端优化版，阅读页工具栏完整可见，首页卡片整齐；新书排在原书之后
- 关键文件：public/.nojekyll 必须保留，否则 GitHub Pages 忽略 _next，CSS/JS 404 样式全丢
- 音频：每页预生成 Aria 女声语速92 mp3，public/audio/<slug>/<page>.mp3，Read to Me 优先播放
- 图片：WebP 最长边1200

## 恢复方法
1. 本地：cd ~/workspace/kids-book && git checkout v8-good（或 git reset --hard v8-good）
2. 构建：NEXT_PUBLIC_BASE_PATH=/kids-book npm run build
3. 部署：把 out/ 推 gh-pages 分支（保留 .nojekyll），源码推 main
4. 验证：curl 首页和 CSS 均200，给 Leo 完整 URL ?v=N
