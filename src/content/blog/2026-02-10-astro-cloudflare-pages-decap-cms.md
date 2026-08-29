---
title: "Decap CMS による Git-based Headless CMS 運用の実践"
description: "GitHub リポジトリをコンテンツストレージとして活用し、Decap CMS を使って快適な執筆環境と自動デプロイを実現する方法を解説します。"
pubDate: 2026-02-10T14:00:00.000Z
updatedDate: 2026-02-11T09:00:00.000Z
heroImage: "/assets/images/blog-2.svg"
tags: ["DecapCMS", "GitHub", "Astro"]
featured: true
draft: false
author: "kitsystemyou"
---

## Git-based CMS とは？

Decap CMS（旧 Netlify CMS）は、コンテンツのデータをデータベースではなく **Git リポジトリ上の Markdown / JSON / YAML ファイル** として保存・管理する Single Page Application（SPA）型 CMS です。

### 主なメリット

1. **バージョン管理の恩恵をフルに享受**
   - すべての記事の変更履歴が Git コミットとして記録される
   - ロールバックや差分確認が Git レベルで容易に行える
2. **ベンダーロックインの排除**
   - コンテンツはプレーンな Markdown 形式で手元に残るため、いつでも別プラットフォームへの移行が可能
3. **ローカルとWeb両方で執筆可能**
   - VS Code 等のローカルエディタで直接 `.md` ファイルを編集しても、Decap CMS の Web UI から編集しても、全く同じリポジトリに変更が反映される

## Decap CMS の設定ファイル構成

`public/admin/config.yml` に CMS の挙動とコレクション（記事スキーマ）を定義します。

```yaml
backend:
  name: github
  repo: kitsystemyou/modern-blog-cloudflare
  branch: main
  base_url: https://modern-blog-cloudflare.pages.dev
  auth_endpoint: /api/auth

local_backend: true

media_folder: "public/assets/images"
public_folder: "/assets/images"

collections:
  - name: "blog"
    label: "Blog Posts"
    folder: "src/content/blog"
    create: true
    slug: "{{year}}-{{month}}-{{day}}-{{slug}}"
    fields:
      - { label: "Title", name: "title", widget: "string" }
      - { label: "Description", name: "description", widget: "text" }
      - { label: "Publish Date", name: "pubDate", widget: "datetime" }
      - { label: "Hero Image", name: "heroImage", widget: "image", required: false }
      - { label: "Tags", name: "tags", widget: "list", default: ["Tech"] }
      - { label: "Featured", name: "featured", widget: "boolean", default: false, required: false }
      - { label: "Draft", name: "draft", widget: "boolean", default: false, required: false }
      - { label: "Body", name: "body", widget: "markdown" }
```

## ローカル開発モード (`local_backend`)

Decap CMS には `local_backend: true` という強力な機能が備わっています。

`npx decap-server` をローカルで立ち上げることで、GitHub の認証やコミットを行わずに、ローカルマシンのファイルシステムと直接通信して CMS の動作確認が可能です。

```bash
# ターミナル1: Astro 開発サーバー
npm run dev

# ターミナル2: Decap CMS ローカルプロキシ
npm run cms

# または一括起動
npm run dev:all
```

ブラウザで `http://localhost:4321/admin` にアクセスすると、GitHub ログインなしでローカルの記事ファイルをリアルタイムに編集・プレビューできます。

## 本番環境での GitHub OAuth 連携

本番環境（Cloudflare Pages）では、GitHub の OAuth アプリケーションを作成し、Cloudflare Pages Functions を通じて安全にアクセストークンを取得します。

詳細は後続の記事で解説します。
