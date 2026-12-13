# Yuki Tsukamoto Portfolio

Figmaでデザインしたポートフォリオサイトのコーディングです。
HTML / CSS / JavaScript を別ファイルに分けています。

## ファイル構成

```
index.html      … ページの構造
style.css       … デザイン（色・レイアウト・レスポンシブ）
script.js       … スクロール表示アニメーションなど
assets/         … 写真・アイコン画像
```

ローカルでは `index.html` をブラウザで開くだけで確認できます。

## GitHubでバージョン管理して、サイトURLを公開する手順

### 1. GitHubでリポジトリを作成する

1. GitHubにログインし、右上の「+」→「New repository」
2. Repository name に好きな名前を入れる（例：`portfolio`）
3. Public を選択（GitHub Pagesの無料公開に必要）
4. 「Add a README file」などのチェックは入れずに「Create repository」

### 2. このフォルダをpushする

ターミナルでこのフォルダ（`site`）を開き、以下を実行します。
`<username>` と `<repo>` は自分のものに置き換えてください。

```bash
git remote add origin https://github.com/<username>/<repo>.git
git branch -M main
git push -u origin main
```

初回pushではGitHubのログイン（ブラウザ認証やトークン）を求められることがあります。

### 3. GitHub Pagesを有効化する

1. GitHubのリポジトリページで「Settings」タブを開く
2. 左メニューの「Pages」を開く
3. 「Build and deployment」の Source で「Deploy from a branch」を選択
4. Branch で `main` と `/ (root)` を選択して「Save」
5. 数分待つと、同じ画面の上部に公開URLが表示されます

公開URLの形式：

```
https://<username>.github.io/<repo>/
```

### 4. 更新するとき

ファイルを編集したら、以下で反映できます。push後、数分でサイトも更新されます。

```bash
git add .
git commit -m "更新内容を書く"
git push
```

## 差し替えポイント

- WORKSのカード6枚：`index.html` の `project-card` の画像・タイトル・カテゴリを差し替え
- SNSアイコン（Instagram / YouTube / note）とContactバッジ：`href="#"` を実際のリンク先に変更
- 写真：`assets/` 内の画像を差し替え（ファイル名は英数字のままがおすすめ）
