# 赵慧 · 25 岁生日回忆录

给姐姐赵慧的生日礼物 —— 2026.12.01

**线上地址**：https://yilin990.github.io/zhaohui-birthday-25/
（手机浏览器直接打开即可，任何网络环境都能访问）

---

## 这个网站里有什么

| 章节 | 内容 |
|------|------|
| 开场 | 她的 25 岁，可吹的蜡烛 |
| 序 | 弟弟写的一段话 |
| 第一章 | **她写给自己的信** —— 蛋糕上的手写字，一行一行浮现 |
| 第二章 | **翻页相册** —— 20 张照片，左右滑动翻页，点一下翻到背面看文案 |
| 第三章 | **她的世界** —— 5 个分类：古装 / 追光 / 旅行 / 软乎 / 吃喝 |
| 第四章 | **许愿墙** —— 写下愿望，会留在页面上 |
| 第五章 | **给姐姐的话** —— 留言信箱 + 一键复制 |
| 结尾 | 礼花 + 署名 |

## 交互说明

- **滑动**：相册左右滑动翻页，桌面端也支持 ← → 方向键
- **点击照片**：翻到背面看那段话，再点翻回来
- **点蜡烛**：吹灭 + 撒礼花
- **🎨**：切换三套配色（奶油粉 / 薄荷绿 / 星夜紫），会记住选择
- **🎵**：播放合成的生日歌（Web Audio 实时生成，无需音频文件）
- **许愿墙 / 留言**：内容存在浏览器本地（localStorage），刷新不丢；点右上角 × 可删除自己写的那条

## 技术

- 纯静态：`index.html` + `assets/css/style.css` + `assets/js/app.js`
- 无框架、无外部依赖、无网络字体 —— 断网也能完整运行
- 图片已压缩到长边 1100px，总共约 3.1MB
- 手写感字体用 macOS / iOS 自带的「楷体 / Kaiti SC」
- 部署：GitHub Pages（源仓库 `yilin990/zhaohui-birthday-25`）

## 改内容

文案和照片顺序都在 `assets/js/app.js` 顶部的 `PHOTOS` 数组里：

```js
{ src:'p01.jpg', cat:'hanfu', short:'列表里的一句话', text:'翻面后的长文案\n支持换行' }
```

- `src`：`assets/photos/` 下的文件名
- `cat`：`hanfu` / `light` / `travel` / `soft` / `food`
- 新增照片：把图片放进 `assets/photos/`，命名 `p21.jpg`，在数组里加一行即可

改完重新发布：

```bash
cd ~/Desktop/zhaohui-birthday-25
git add -A && git commit -m "更新" && git push
```

GitHub Pages 会在 1 分钟内自动更新。

## 本地预览

```bash
cd ~/Desktop/zhaohui-birthday-25
python3 -m http.server 8777 --bind 0.0.0.0
```

同一 Wi-Fi 下，手机访问 `http://<Mac的局域网IP>:8777/` 即可。

