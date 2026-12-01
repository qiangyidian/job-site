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

## 部署（GitHub Pages）

1. 在 GitHub 新建仓库 `qiangyidian/job-site`（public），推送本目录。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 在域名服务商添加 DNS 记录：

   | 类型 | 主机记录 | 记录值 |
   | --- | --- | --- |
   | CNAME | `job` | `qiangyidian.github.io` |

4. 推送 `main` 后自动部署；在 Pages 设置里勾选 **Enforce HTTPS**。
   证书签发通常需要几分钟到半小时。

> 当前 `qiangi.top` 主站由自己的 VPS 提供服务，`job` 是独立子域，
> 指向 GitHub Pages 不会影响主站。若更希望跟随主站部署，也可以把本目录
> rsync 到 `/var/www/job.qiangi.top` 并新增一个 Nginx server 块。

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
