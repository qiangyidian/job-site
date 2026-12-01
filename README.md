# qiangi · 求职主页

面向面试的单页作品集：介绍独立开发的 **SQL2ER**（SQL / 源码 → 6 类系统结构图），
展示真实产品截图、技术架构、关键工程决策，以及过去 12 个月 16.3B Tokens 的 AI 编程用量。

线上地址：<https://job.qiangi.top>

## 面试官体验账号

| 字段 | 值 |
| --- | --- |
| 邮箱 | `test01@sql2er.local` |
| 密码 | `test01` |
| 昵称 | `test01` |

打开 <https://sql2er.qiangi.top/login>，用以上账号直接登录体验，无需注册。

## 本地预览

```bash
cd job
python3 -m http.server 8088
# 打开 http://127.0.0.1:8088
```

无需构建、无依赖，纯静态 `index.html + styles.css + app.js`。

## 目录

```
.
├── index.html              # 页面内容（文案、各区块）
├── styles.css              # 设计令牌、布局、响应式
├── app.js                  # 滚动揭示、灯箱、复制邮箱、导航高亮
├── assets/                 # 真实截图（产品界面 + 用量热力图）+ 分享封面
├── favicon.svg
├── CNAME                   # job.qiangi.top
└── .github/workflows/pages.yml
```

## 部署（VPS）

线上由自己的 VPS 提供，与 `qiangi.top` 主站一致：

- 地址：<https://job.qiangi.top>
- 服务器：`45.205.22.245`（Ubuntu + Nginx 1.18 + Certbot）
- 站点目录：`/var/www/job.qiangi.top`
- 仓库副本：`/root/job-site`
- 发布脚本：`/root/deploy-job-site.sh`（git fetch + rsync + chown）
- 证书：`/etc/letsencrypt/live/job.qiangi.top`，Certbot 自动续期
- Nginx 配置：`/etc/nginx/sites-available/job.qiangi.top`（80 跳 443、gzip、静态缓存）

更新流程：

```bash
ssh root@45.205.22.245
/root/deploy-job-site.sh
```

DNS 记录已配置：`job.qiangi.top` CNAME → `45.205.22.245`（阿里云云解析）。

> 仓库里的 GitHub Pages 工作流仍保留，用作构建/预览；`job.qiangi.top`
> 的流量现在由 VPS 提供。若需要「push 即自动发布」，可以在服务器上加一个
> systemd timer 定时执行 `/root/deploy-job-site.sh`，或改为 SSH deploy key。

## 修改内容

- 文案与区块：`index.html`
- 颜色、字号、间距：`styles.css` 顶部的 `:root` 变量
- 联系方式：搜索 `qiangi2@163.com`（`index.html` 与 `app.js` 各一处）
- 截图：替换 `assets/` 下同名文件即可，`data-caption` 控制灯箱说明

## 数据口径

| 指标 | 数值 | 来源 |
| --- | --- | --- |
| 真实消耗 Tokens | 16.3B / 162.76 亿 | 用量面板，2025-10-13 — 2026-10-16 |
| 总请求数 | 119,272 / 11.9 万 | 同上 |
| 总成本 | $5,087.97 | 同上 |
| 缓存命中率 | 87.5% | 同上 |

## 许可

页面文案与截图归 qiangi 所有；代码可自由参考。
