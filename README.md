# wf-todo

ワンダーフェスティバルでチェックしたいディーラーブースをメモするアプリ。

- ホール・スペース・ブース番号でブースを登録
- メモ、Xアカウント、タグ、訪問済/未訪問を管理
- 一覧画面でホール・タグ・訪問状態によるフィルタとソート
- データはブラウザのlocalStorageに保存（サーバーなし）
- JSONでのエクスポート/インポートに対応

## セットアップ

```bash
npm install
```

## 開発

```bash
npm run dev
```

## 品質チェック

```bash
npm run format
npm run lint
npm run test
npm run build
```

## ライセンス

[LICENSE](./LICENSE) を参照してください（MITベース、転売ヤー活動への利用のみ禁止）。
