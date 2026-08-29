---
title: "Cloudflare Zero Trust (Access) で /admin 画面を強固に保護する"
description: "Cloudflare Access を利用して、Decap CMS の管理画面 (/admin) にセキュアな認証レイヤーを追加する設計と設定手順を解説します。"
pubDate: 2026-02-28T16:00:00.000Z
heroImage: "/assets/images/blog-3.svg"
tags: ["Security", "Cloudflare", "ZeroTrust"]
featured: false
draft: false
author: "kitsystemyou"
---

## なぜ静的 CMS でも認証保護が必要なのか？

Decap CMS は静的な HTML/JS ファイルとして `/admin/index.html` に配置されます。

GitHub バックエンドを使用する場合、記事の投稿や変更には GitHub アカウントの OAuth 認可が必要ですが、管理画面自体が誰でも閲覧可能になっていると、以下のリスクや懸念が生じます。

- OAuth Client ID やバックエンド設定情報の無制限な露出
- CMS 画面に対するブルートフォースやスクリプト攻撃
- 管理画面の存在自体が外部から探索されるリスク

そこで、Cloudflare の **Zero Trust (Cloudflare Access)** を用いて、ネットワーク・エッジレイヤーで `/admin` パスへのアクセスを完全に遮断・認証します。

## Cloudflare Zero Trust のアーキテクチャ

```
[User Browser]
       │  Request /admin/*
       ▼
[Cloudflare Edge CDN]
       │
   [Zero Trust Access Evaluation]
       ├── 未認証 ──► Cloudflare ログイン画面 (One-Time PIN / IdP)
       └── 許可済 ──► /admin/index.html を返却 ──► Decap CMS 起動
```

### Zero Trust (Cloudflare Access) の特長

1. **ゼロコード実装**
   - Web アプリケーション側のコード変更は一切不要。Cloudflare ダッシュボード上の設定のみで完結します。
2. **多様な認証プロバイダ**
   - 一時的なメール PIN（ワンタイムコード）
   - Google Workspace / 個人 Gmail
   - GitHub / Okta / Azure AD など
3. **無料枠の広さ**
   - Cloudflare Zero Trust は個人開発や小規模チーム向けに最大50ユーザーまで完全無料で利用可能です。

## 設定の流れ

1. Cloudflare Zero Trust ダッシュボードにアクセス
2. **Access** > **Applications** > **Add an application** を選択（Self-hosted を指定）
3. ドメイン設定で `modern-blog-cloudflare.pages.dev/admin*` またはカスタムドメインを指定
4. ポリシー作成:
   - Action: `Allow`
   - Include: 自分のメールアドレス (`Emails: your-email@example.com`)
5. 保存して完了！

これにより、自分以外のユーザーが `/admin` にアクセスしても、Cloudflare の認証画面が表示され、ブログの管理画面を安全に守ることができます。
