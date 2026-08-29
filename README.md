# Modern Blog (Astro + Decap CMS + Cloudflare Pages & Zero Trust)

[![Astro](https://img.shields.io/badge/Astro-5.x-FF5D01.svg?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Edge-F38020.svg?logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)
[![Decap CMS](https://img.shields.io/badge/Decap_CMS-Git--based-2563EB.svg)](https://decapcms.org)
[![Zero Trust](https://img.shields.io/badge/Security-Cloudflare_Zero_Trust-059669.svg)](https://www.cloudflare.com/zero-trust/)

Astro、Tailwind CSS、Decap CMS（旧 Netlify CMS）、Cloudflare Pages/Functions、そして Cloudflare Zero Trust（Cloudflare Access）を融合させた、モダンで洗練されたハイパフォーマンス個人技術ブログ基盤です。

---

## 🌟 特徴とハイライト

- **⚡️ 圧倒的な表示速度 (Astro 5 + Edge CDN):**
  - デフォルトで JavaScript ゼロの高速静的 HTML 配信
  - アイランドアーキテクチャによる必要な箇所だけのインタラクティブ化
- **🎨 洗練されたモダンUI (Tailwind CSS v4):**
  - 完全レスポンシブデザイン（モバイル / タブレット / デスクトップ）
  - システム設定連動 ＋ 手動切り替え可能なダークモード（画面チラつき防止スクリプト付き）
  - `@tailwindcss/typography` による洗練された記事レイアウト
- **✍️ Git-based Headless CMS (Decap CMS):**
  - ブラウザから直感的に Markdown 記事を執筆・画像管理
  - **ローカル開発モード (`local_backend`) 対応:** `npm run dev:all` で GitHub ログイン不要の即時ローカル執筆・編集が可能
- **🔒 エンタープライズ級のセキュリティ (Cloudflare Zero Trust):**
  - `/admin` の管理画面パスを Cloudflare Access（メールワンタイムPIN / Google / GitHub 等）で多要素保護
  - パスワード管理やサーバー保守の完全不要化
- **🚀 サーバーレス OAuth プロキシ (Cloudflare Pages Functions):**
  - `functions/api/auth.ts` および `functions/api/callback.ts` により、外部の認証サーバー不要で GitHub OAuth 連携を完結
- **🔍 豊富なブログ機能:**
  - クライアントサイド・リアルタイム記事検索 & タグフィルタ
  - 記事詳細の自動目次 (Table of Contents / スクロール追従ハイライト)
  - 読了時間の自動算出
  - 前後記事へのナビゲーションリンク
  - SEO 最適化（メタタグ、OpenGraph、Twitter カード、Canonical URL、JSON-LD）
  - 自動生成される RSS フィード (`/rss.xml`) 及び サイトマップ (`/sitemap-index.xml`)

---

## 📁 ディレクトリ構成

```
modern-blog-cloudflare/
├── docs/
│   └── cloudflare-zero-trust-setup.md # Cloudflare Zero Trust 設定ガイド
├── functions/                         # Cloudflare Pages Functions (エッジAPI)
│   └── api/
│       ├── auth.ts                   # GitHub OAuth 開始エンドポイント
│       └── callback.ts               # GitHub OAuth トークン交換 & postMessage
├── public/
│   ├── admin/
│   │   ├── config.yml                # Decap CMS コレクション & バックエンド設定
│   │   └── index.html                # Decap CMS 管理画面
│   ├── assets/images/                # 記事画像・アバター等
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/                   # Astro UI コンポーネント群
│   │   ├── BaseHead.astro            # SEO・OGP・メタタグ
│   │   ├── BlogCard.astro            # 記事カード
│   │   ├── Breadcrumb.astro          # パンくずリスト
│   │   ├── Footer.astro              # フッター
│   │   ├── FormattedDate.astro       # 日付フォーマッタ
│   │   ├── Header.astro              # ヘッダー・ナビゲーション
│   │   ├── Search.astro              # リアルタイム検索バー
│   │   ├── TableOfContents.astro     # 目次 (TOC)
│   │   ├── TagBadge.astro            # タグバッジ
│   │   └── ThemeToggle.astro         # ダークモード切り替え
│   ├── content/
│   │   └── blog/                     # Markdown 記事コンテンツ
│   ├── content.config.ts             # Astro Content Collections (Zod スキーマ定義)
│   ├── layouts/
│   │   ├── BaseLayout.astro          # 基本レイアウト
│   │   └── BlogPostLayout.astro      # 記事詳細レイアウト
│   ├── pages/
│   │   ├── 404.astro                 # 404 ページ
│   │   ├── about.astro               # プロフィール・About ページ
│   │   ├── blog/
│   │   │   ├── [...slug].astro       # 記事個別ページ
│   │   │   └── index.astro           # 記事一覧 & 検索
│   │   ├── index.astro               # トップページ (Hero, 最新記事, タグ)
│   │   ├── rss.xml.ts                # RSS 2.0 フィード生成
│   │   └── tags/
│   │       ├── [tag].astro           # タグ別記事一覧
│   │       └── index.astro           # 全タグ一覧
│   ├── styles/
│   │   └── global.css                # Tailwind CSS v4 & カスタムスタイル
│   └── utils/
│       ├── readingTime.ts            # 読了時間計算ユーティリティ
│       └── site.config.ts            # サイト共通設定（タイトル・著者・SNS等）
├── astro.config.mjs                  # Astro 設定ファイル
├── package.json
├── tsconfig.json
└── wrangler.json                     # Cloudflare Pages / Wrangler 設定
```

---

## 🛠️ ローカル開発手順

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. 開発サーバーの起動

#### パターン A: ブログ本体のみ起動
```bash
npm run dev
```
ブラウザで `http://localhost:4321` にアクセスします。

#### パターン B: ブログ ＋ Decap CMS ローカル執筆サーバーの一括起動 (推奨)
```bash
npm run dev:all
```
- ブログ本体: `http://localhost:4321`
- Decap CMS 管理画面: `http://localhost:4321/admin`
  - ローカルバックエンド (`decap-server`) が連動するため、GitHub ログインなしでローカルの Markdown ファイルを GUI で作成・編集できます。

---

## 🚀 デプロイ & 本番環境設定

### 1. Cloudflare Pages への接続
1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/) > **Workers & Pages** > **Create application** > **Pages** を選択。
2. 本 GitHub リポジトリ（`kitsystemyou/modern-blog-cloudflare`）を連携。
3. ビルド設定:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

### 2. GitHub OAuth App の作成 & 環境変数設定
Decap CMS が本番環境で GitHub リポジトリに記事をコミットできるようにします。

1. [GitHub Developer Settings > OAuth Apps](https://github.com/settings/developers) で **New OAuth App** を作成:
   - **Homepage URL**: `https://<your-project>.pages.dev`
   - **Authorization callback URL**: `https://<your-project>.pages.dev/api/callback`
2. 取得した `Client ID` と `Client Secret` を Cloudflare Pages の **Settings > Environment variables** に登録:
   - `GITHUB_CLIENT_ID` = `your_client_id`
   - `GITHUB_CLIENT_SECRET` = `your_client_secret` (暗号化を推奨)

### 3. Cloudflare Zero Trust で `/admin` を保護
詳細な手順は [docs/cloudflare-zero-trust-setup.md](file:///home/minatosingull/ghq/github.com/kitsystemyou/modern-blog-cloudflare/docs/cloudflare-zero-trust-setup.md) をご覧ください。

---

## 📝 記事の執筆方法

### 方法 1: Decap CMS (GUI)
- ローカル: `http://localhost:4321/admin` にアクセス
- 本番: `https://<your-domain>/admin` にアクセス（Cloudflare Access 認証後に GitHub ログイン）

### 方法 2: VS Code などのエディタで直接作成
`src/content/blog/` 配下に新しい `.md` ファイルを作成します。

```markdown
---
title: "記事のタイトル"
description: "記事の概要や抜粋文"
pubDate: 2026-08-30T10:00:00.000Z
heroImage: "/assets/images/blog-1.svg"
tags: ["Astro", "WebDev"]
featured: false
draft: false
author: "kitsystemyou"
---

## 見出し

ここに Markdown 本文を記載します。
```

---

## 📜 ライセンス

MIT License
