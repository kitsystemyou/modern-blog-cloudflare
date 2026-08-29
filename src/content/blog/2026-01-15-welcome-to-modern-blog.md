---
title: "Astro × Cloudflare Pages で始めるモダン技術ブログ"
description: "Astro 5、Tailwind CSS、Decap CMS、そして Cloudflare Pages & Zero Trust を組み合わせた次世代の技術ブログ基盤の設計と構築について解説します。"
pubDate: 2026-01-15T10:00:00.000Z
updatedDate: 2026-01-16T15:30:00.000Z
heroImage: "/assets/images/blog-1.svg"
tags: ["Astro", "Cloudflare", "Jamstack"]
featured: true
draft: false
author: "kitsystemyou"
---

## はじめに

個人開発者やエンジニアにとって、自らの知見や技術的挑戦を発信する「個人技術ブログ」は、思考の整理やポートフォリオとして非常に重要な存在です。

しかし、WordPress などの従来の CMS は運用の手間やセキュリティ保守の負担が大きく、かといってフルスクラッチで毎回構築するのはメンテナンスコストがかかります。

そこで本ブログでは、**Astro**、**Cloudflare Pages**、**Decap CMS**、そして **Cloudflare Zero Trust** を組み合わせた、堅牢かつ超高速な Jamstack 構成を採用しました。

## アーキテクチャの概要

本ブログシステムの主要コンポーネントは以下の通りです。

```
[Decap CMS (Browser)]
       │
       ▼ (GitHub OAuth / PR & Commit)
[GitHub Repository (Markdown / Content Collections)]
       │
       ▼ (Git Push / Cloudflare Pages Build Hook)
[Cloudflare Pages (Global Edge CDN / Functions)]
       │
       ▼
[Users (Fast Static Delivery)]
```

### 主な技術選定の理由

1. **Astro**
   - デフォルトでゼロ JavaScript を実現するアイランドアーキテクチャ
   - Content Collections による厳格な型安全な Markdown/MDX 管理
   - 圧倒的なビルド速度と開発者体験（DX）

2. **Cloudflare Pages & Functions**
   - 世界中のエッジロケーションからミリ秒単位の超高速レスポンス
   - GitHub 連携による完全自動 CI/CD パイプライン
   - Decap CMS の認証用 OAuth プロキシを Cloudflare Pages Functions (`/functions/api/callback.ts`) でサーバーレス実装

3. **Decap CMS (旧 Netlify CMS)**
   - Git リポジトリをデータストアとするオープンソースの Headless CMS
   - ブラウザから GUI で直感的に Markdown 記事の作成・編集が可能
   - 画像などのメディアファイルも Git リポジトリ内で一元管理

4. **Cloudflare Zero Trust (Cloudflare Access)**
   - `/admin` の管理画面パスをワンクリックでエンタープライズ級の認証（メールワンタイムパスコード、Google、GitHub 等）で保護

## 実装のポイント

### 1. 型安全な Content Collections

Astro の Content Collections を使用することで、記事のフロントマター（メタデータ）を Zod スキーマで厳格にバリデーションできます。

```typescript
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      tags: z.array(z.string()),
      heroImage: z.string().optional(),
    }),
  }),
};
```

### 2. スタイリングとダークモード

Tailwind CSS を採用し、システム設定に追従しつつ手動でも切り替え可能なダークモードを実装しています。

## おわりに

この構成により、サーバーの脆弱性管理やデータベースの運用から完全に解放され、コンテンツの執筆と技術の探求に集中できるようになりました。

今後の記事では、Decap CMS の詳細な設定や Cloudflare Zero Trust のセットアップ手順についても詳しく解説していきます。
