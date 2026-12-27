# 室蘭フェリーターミナル 有志サイト

Look at the [Nuxt 3 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# yarn
yarn install

# npm
npm install

# pnpm
pnpm install
```

## Development Server

Start the development server on http://localhost:3000

```bash
npm run dev
```

お知らせ・祝日・運賃の期間・運航状況は、本番では Cloudflare の KV から読みます。手元では `.data/site-data` のファイルを読むので、必要なら本番のデータを保存しておきます。

```bash
mkdir -p .data/site-data
for name in announcements holidays seiran-price-schedules seiran-status; do
  curl -f "https://muroran-ferry.net/api/$name" -o ".data/site-data/$name"
done
```

## Production

Build the application for production:

```bash
npm run build
```

Locally preview production build:

```bash
npm run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
