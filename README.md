# CHAC 创奇电气 — 网站拷贝与再设计

以 [chac-cn.com](https://www.chac-cn.com/)（浙江创奇电气股份有限公司官网）为参考，保留其视觉语言、版式与动效骨架，并在此基础上提升细节的静态站点实现。

## 交付范围（11 类页面模板）

| 模板 | 文件 |
| --- | --- |
| 首页（含 FAQ 板块） | `index.html` |
| 产品中心（分类/筛选/搜索/排序） | `products.html` |
| 产品详情（×43） | `product/<型号>.html`（由 `scripts/generate-pages.mjs` 生成） |
| 关于我们（简介/优势/历程/荣誉/文化/市场） | `about.html` |
| 媒体中心（新闻列表） | `news.html` |
| 新闻详情（×6） | `news/<slug>.html`（生成） |
| 常见问题 FAQ 页 | `faq.html` |
| 联系我们（询盘表单 + 校验） | `contact.html` |
| 企业相册（灯箱画廊） | `gallery.html` |
| 站内搜索 | `search.html`（检索 `assets/js/data.js` 索引） |
| 自定义 404 | `404.html` |

## 目录结构

```
chac/
├─ index.html … 404.html     # 静态页面
├─ product/  news/           # 详情页（脚本生成）
├─ assets/
│  ├─ css/main.css           # 设计系统（令牌取自原站深海军蓝 #1a3968）
│  ├─ js/                    # data.js（站点数据）/ main.js（共享骨架与交互）/ 各页脚本
│  └─ images/                # 原创蓝图风 SVG 插画（脚本生成）
└─ scripts/
   ├─ build-images.mjs       # 生成全部 SVG 图像资产
   └─ generate-pages.mjs     # 从 data.js 生成产品/新闻详情页
```

## 使用

- 直接双击 `index.html` 即可浏览（经典脚本，无模块、无 fetch，支持 file://）。
- 本地预览：`npx serve .` 或 `python -m http.server`。
- 重新生成图像 / 详情页：`node scripts/build-images.mjs && node scripts/generate-pages.mjs`。

## 设计与实现要点

- **保留原站**：深蓝工业配色（主色 #1A3968）、大字号双语 Hero、圆形图标价值观横带、白卡产品矩阵、深色三栏页脚、右侧悬浮联络挂件 + 回到顶部、滚动渐显动效。
- **提升**：统一令牌化设计系统（间距/字阶/动效曲线）、Ken Burns 缓推 + 文案逐行入场的轮播、数字滚动统计、可拖拽产品轮播、键盘可用的选项卡/手风琴/灯箱、下拉式站内搜索层、完整响应式（1440/768/390）与 `prefers-reduced-motion` 支持。
- **内容原创**：全部文案基于企业公开事实改写（1995 年创立、专精特新小巨人、年产一亿极、CCC/CE/CB/REACh/RoHS、30+ 出口国家、0577-27888888、marketing@chac.cc 等），未虚构资质与数据。
- **诚实声明**：微信二维码为占位图；表单为演示环境（不真实发送）；产品说明书未挂载文件（提示联系获取）；相册与地图为原创插画示意。
