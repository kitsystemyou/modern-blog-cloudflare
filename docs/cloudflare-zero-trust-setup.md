# Cloudflare Zero Trust (Cloudflare Access) セットアップガイド

本ドキュメントでは、本ブログアプリケーションの管理画面（Decap CMS: `/admin`）を **Cloudflare Zero Trust (Cloudflare Access)** を用いて保護し、許可されたユーザーのみがアクセスできるように設定する手順を解説します。

---

## 1. アーキテクチャと保護の仕組み

```
[利用者ブラウザ]
       │  アクセス: https://<your-domain>/admin
       ▼
[Cloudflare Global Edge]
       │
   [Zero Trust Access 判定]
       ├── [未認証 / 不許可] ──► Cloudflare Access ログイン画面（ワンタイムPIN / IdP）
       └── [認証・許可済み]   ──► /admin/index.html を配信 ──► Decap CMS 起動
```

Decap CMS は静的な Single Page Application として配信されますが、Cloudflare Access を適用することで、Webサーバーやデータベースを追加することなく、エッジレイヤーでエンタープライズレベルのアクセス制御（SSO / MFA / メールOTP）を実現できます。

---

## 2. 前提条件

1. Cloudflare アカウント（無料プランで最大50ユーザーまで利用可能）
2. Cloudflare Pages に本リポジトリがデプロイ済みであること（またはカスタムドメインが Cloudflare DNS で管理されていること）
3. GitHub OAuth App が作成済みであること（後述のセクション4参照）

---

## 3. Cloudflare Zero Trust (Access) の設定手順

### ステップ 1: Zero Trust ダッシュボードの初期化
1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/) にログインします。
2. 左メニューから **Zero Trust** を選択します。
3. 初回の場合は、チーム名（例: `my-org-blog`）を入力し、無料の Free プランを選択して初期セットアップを完了します。

### ステップ 2: 認証プロバイダ (Identity Provider) の設定
1. Zero Trust ダッシュボードの **Settings** > **Authentication** を開きます。
2. **Login methods** で **One-time PIN**（メール認証コード）がデフォルトで有効になっています。
   - Google や GitHub アカウントでのログインを行いたい場合は、**Add new** から任意の IdP を追加します。

### ステップ 3: Access Application（保護対象アプリ）の作成
1. 左メニューから **Access** > **Applications** を開きます。
2. **Add an application** ボタンをクリックし、**Self-hosted** を選択します。
3. アプリケーションの基本情報を入力します:
   - **Application name**: `Modern Blog CMS Admin`
   - **Session Duration**: `24 hours`（または任意のセッション有効期間）
   - **Application domain**:
     - **Domain**: ご利用のドメイン（例: `yourdomain.com` または `modern-blog-cloudflare.pages.dev`）
     - **Path**: `admin*` （`/admin` 配下のすべてのパスを保護）
4. **Next** をクリックします。

### ステップ 4: アクセスポリシー (Policy) の作成
1. **Policy name**: `Allow Blog Admin`
2. **Action**: `Allow`
3. **Configure rules** > **Include** にて以下を設定します:
   - **Selector**: `Emails`
   - **Value**: 管理者としてアクセスを許可したいメールアドレス（例: `admin@example.com`）
   *(複数人いる場合はカンマ区切りまたは `Emails ending in` 等でドメイン単位の許可も可能です)*
4. **Next** をクリックし、追加の設定（CORSやヘッダー）はデフォルトのまま **Save application** をクリックして保存します。

---

## 4. GitHub OAuth App と Cloudflare Pages 環境変数の連携

本番環境の Decap CMS から GitHub リポジトリへ記事をコミット・プッシュできるように、GitHub OAuth アプリケーションを設定します。

### ステップ 1: GitHub OAuth App の作成
1. [GitHub Settings > Developer settings > OAuth Apps](https://github.com/settings/developers) にアクセスします。
2. **New OAuth App** をクリックします。
3. 以下の情報を入力します:
   - **Application name**: `Modern Blog Decap CMS`
   - **Homepage URL**: `https://<your-pages-domain>.pages.dev`（または本番ドメイン）
   - **Authorization callback URL**: `https://<your-pages-domain>.pages.dev/api/callback`
4. **Register application** をクリックします。
5. 生成された **Client ID** をコピーします。
6. **Generate a new client secret** をクリックし、生成された **Client Secret** をコピーします。

### ステップ 2: Cloudflare Pages に環境変数を設定
1. Cloudflare ダッシュボードの **Workers & Pages** > 対象の Pages プロジェクトを開きます。
2. **Settings** > **Environment variables** を開きます。
3. **Add variables** をクリックし、以下の変数を登録します:
   - `GITHUB_CLIENT_ID`: (ステップ1でコピーした Client ID)
   - `GITHUB_CLIENT_SECRET`: (ステップ1でコピーした Client Secret) ※「Encrypt」にチェックを入れて暗号化を推奨
4. **Save** をクリックします。

---

## 5. 動作確認とテスト

1. ブラウザでシークレットウィンドウを開きます。
2. `https://<your-domain>/admin` にアクセスします。
3. Cloudflare Access の認証画面が表示されることを確認します。
4. 設定したメールアドレスを入力し、受信したワンタイムPINを入力して認証します。
5. 認証完了後、Decap CMS の管理画面が表示され、**Login with GitHub** をクリックして記事の作成・編集ができることを確認します。

---

## 6. よくある質問 (FAQ) & トラブルシューティング

### Q1. ローカル開発時に Cloudflare Access や GitHub OAuth は必要ですか？
**いいえ、不要です。**
本プロジェクトは `local_backend: true` を有効化しているため、ローカルでは `npm run dev:all`（Astro + `decap-server`）を実行することで、認証なしでローカルの Markdown ファイルを直接編集・保存できます。

### Q2. チームメンバーを追加したい場合はどうすればよいですか？
Cloudflare Zero Trust ダッシュボードの **Access** > **Applications** > 対象アプリのポリシー編集画面にて、`Include` ルールに該当メンバーのメールアドレスを追加するだけで即座にアクセス権が付与されます。
