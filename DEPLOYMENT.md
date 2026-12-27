# 自定义域名绑定说明

当前部署地址：https://xingyu-110.github.io/peilegezhen-geo/

## 推荐：绑定 `www.peilegezhen.com` 或 `peilegezhen.com`

1. 在域名 DNS（如阿里云解析）添加记录：
   - 推荐先加 `www`：类型 CNAME，主机记录 `www`，记录值 `xingyu-110.github.io`
   - 若要裸域 `peilegezhen.com`：添加 4 条 A 记录指向 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`；或把裸域 301 到 www
2. 在 GitHub 仓库 Settings → Pages → Custom domain 填入 `www.peilegezhen.com`（或 `peilegezhen.com`），保存并等待 DNS 校验；开启 Enforce HTTPS。
3. 把本仓库根目录新增 `CNAME` 文件写入相同域名（GitHub 也可能自动创建）。
4. 用 `python scripts/prepare_public_site.py --base-url https://www.peilegezhen.com/` 重新生成绝对 URL（sitemap/canonical/og:url/JSON-LD），提交并推送。
5. 更新站点页脚/关于页的备案信息（ICP 备案号以域名实际备案为准）。
6. 验证：`https://www.peilegezhen.com/`、`robots.txt`、`sitemap.xml`、`llms.txt` 均可访问；到百度搜索资源平台 / Bing Webmaster / Google Search Console 提交 sitemap。

## 注意

- 当前 `peilegezhen.com` 的 A 记录指向 `47.95.37.173`，HTTP 返回 404；切换前请确认旧服务是否需要保留。
- GitHub Pages 的 `robots.txt` 仅在自定义域名根路径下生效；绑定自定义域名后请重新验证。
- 不要在没有 DNS 记录时提前写入 `CNAME`，否则可能影响 github.io 访问。
