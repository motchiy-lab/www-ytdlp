## コマンド

```sh
npm install
npm run dev
npm run build
npm run preview
npm run deploy
```

CloudflareのBuild commandは `npm run build`、Deploy commandは `npm run deploy` に設定してください。Cloudflare CLIでビルド成果物をデプロイします。

既存サイトのフロントエンドはAstroで静的生成し、`/ip` ページと `/ip.json` エンドポイントはCloudflare上でリクエストごとにレンダリングします。
ダウンロードAPIのホストは `PUBLIC_YTDLP_API_BASE_URL` で設定できます（例: `.env` に `PUBLIC_YTDLP_API_BASE_URL=http://localhost:8080`）。
未設定の場合は `https://api.motchiy.com` を使用します。Cloudflareでホストを変更する場合は、Workerの実行時変数ではなくビルド環境変数として設定してください。
yt-dlpのダウンロード要求は `/ytdlp/request` に `videoUrl`、`fileFormat`、`platform` をJSONでPOSTします。
Gallery-dlのダウンロード要求は `/gallery-dl/request` に `url` と任意の `fileFormat` をJSONでPOSTします。Gallery-dlのダウンロードでは元の形式を使用するため、`fileFormat` は送信しません。
POSTの `task_id` を受け取り、1秒間隔でそれぞれ `/ytdlp/tasks/{task_id}` または `/gallery-dl/tasks/{task_id}` を呼び出して状態を確認します。
APIの状態レスポンスは `status` と `message` を返し、`completed` ではHTTPSの `download_url` にブラウザーを移動し、`failed` ではエラーを表示します。

公開用ファイルは `dist/` に生成されます。既存の `.html` URLを維持するためAstroをfile形式で出力する設定にしています。
[CSS、画像、共有用スクリプトは `public/` から配信します。
ブラウザーから別オリジンのAPIに接続するため、API側でサイトオリジンのCORSとJSONのPOST/OPTIONSを許可してください。
