# 自定义域名绑定说明

当前部署地址：https://peilegezhen.com/

> **2026-12-27 晚状态**：已绑定 `peilegezhen.com`（GitHub Pages 自定义域名）；根域 A 记录为 4 个 GitHub Pages IP，`www` CNAME → `xingyu-110.github.io`；HTTPS 已强制，证书覆盖 `peilegezhen.com` 与 `www.peilegezhen.com`（GitHub 自动签发/续期，本次到期 2027-03-27）；`http` 与 `www` 均 301 到 `https://peilegezhen.com/`。DNS 托管阿里云云解析（dns19/dns20.hichina.com）。以下记录留作变更/复核步骤。

## 配置 `www.peilegezhen.com` 或 `peilegezhen.com`

1. 域名 DNS 在阿里云：控制台 → 云解析 DNS → 域名解析 → peilegezhen.com → 解析设置（当前 NS 为 dns19.hichina.com / dns20.hichina.com，根域 A 记录为 47.95.37.173，HTTP 404）。
   - 推荐主域名用裸域 `peilegezhen.com`：删除/替换原 A 记录，添加 4 条 A 记录 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`；`www` 添加 CNAME 指向 `xingyu-110.github.io`。也可只绑定 `www.peilegezhen.com`（CNAME → xingyu-110.github.io），裸域 301 到 www。
2. 在 GitHub 仓库 Settings → Pages → Custom domain 填入同一域名（裸域或 www），保存并等待 DNS 校验；如提示域名所有权验证，在阿里云添加 `_github-pages-challenge-xingyu-110` TXT 记录（值以 GitHub 提示为准）；开启 Enforce HTTPS。
3. 把本仓库根目录新增 `CNAME` 文件写入相同域名（GitHub 也可能自动创建）。
4. 用 `python scripts/prepare_public_site.py --base-url https://www.peilegezhen.com/` 重新生成绝对 URL（sitemap/canonical/og:url/JSON-LD），提交并推送。
5. 更新站点页脚/关于页的备案信息（ICP 备案号以域名实际备案为准）。
6. 验证：`https://www.peilegezhen.com/`、`robots.txt`、`sitemap.xml`、`llms.txt` 均可访问；到百度搜索资源平台 / Bing Webmaster / Google Search Console 提交 sitemap。

## 注意

- 当前 `peilegezhen.com` 的 A 记录指向 `47.95.37.173`，HTTP 返回 404；切换前请确认旧服务是否需要保留；不要同时保留旧 A 记录与 GitHub Pages A 记录。
- GitHub Pages 的 `robots.txt` 仅在自定义域名根路径下生效；绑定自定义域名后请重新验证。
- 不要在没有 DNS 记录时提前写入 `CNAME`，否则可能影响 github.io 访问。
