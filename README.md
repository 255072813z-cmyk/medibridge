# MediBridge China — 网站 / Website

面向英国和欧洲患者的国际就医协调服务网站，有英文版（默认）和简体中文版。
纯静态网站：没有构建步骤，不用 Cookie 和浏览器存储，不加载任何外部资源。

A static website for an international patient-coordination service for patients from the UK and Europe, in English (default) and Simplified Chinese. No build step, no cookies or browser storage, no external requests.

> **状态：预览版 / Status: preview.** `draftMode` 开启，页面带 `noindex`。标有 [TO BE FILLED] 的信息仍在确认，标有 [TO BE IMPLEMENTED] 的服务尚未开通。中文版是翻译初稿，尚未经专业医学翻译和律师审核。
> Details marked [TO BE FILLED] are still being confirmed; services marked [TO BE IMPLEMENTED] are not available yet. The Chinese version is a draft translation that has not yet been reviewed by a medical translator or a lawyer.

## 目录 / Layout

| 路径 | 内容 |
|---|---|
| `website/` | 网站本体，也是唯一发布的文件夹。英文 `index.html`，中文 `index.html?lang=zh-CN` |
| `website/content/config.js` | 业务设置与服务开关 |
| `website/content/data.js` | 价格对比数字与来源注释 |
| `website/content/en-GB.js`、`zh-CN.js` | 全部英文、中文文案（结构相同） |
| `tools/check-content.mjs` | 内容检查：未填项、未就绪服务、违规用语、中英文逐项一致 |
| `tools/export-copy.mjs` | 导出全部文案供审阅（写入 `internal/`，该目录不进本仓库） |
| `tools/tests/` | 浏览器测试（Playwright + axe-core） |
| `.github/workflows/deploy-pages.yml` | 只把 `website/` 发布到 GitHub Pages |

## 本地预览 / Preview locally

```bash
cd website
python3 -m http.server 8000
# 英文 http://localhost:8000/   中文 http://localhost:8000/?lang=zh-CN
```

## 检查与测试 / Checks and tests

```bash
node tools/check-content.mjs            # 日常检查（Node.js 18+）
node tools/check-content.mjs --launch   # 上线前检查

cd tools/tests && npm install && npx playwright install chromium && npm test
```

## 发布 / Deploy

在仓库 Settings → Pages → Build and deployment → Source 选择 “GitHub Actions”，之后推送到 `main` 会自动发布 `website/`。发布前内容检查会先运行。

## 不在本仓库中的内容 / Not in this repository

本仓库是公开的。内部运营文件、待填资料清单、数据核验清单、发布前检查表和审阅用文案稿另行保存，不放进公开仓库（`.gitignore` 已排除）。**任何患者资料都不得提交到任何仓库。**

This repository is public. Internal operating documents, checklists and review copies are kept elsewhere and are excluded by `.gitignore`. Never commit patient data of any kind.
