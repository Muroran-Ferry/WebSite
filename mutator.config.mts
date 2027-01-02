import { defineConfig } from '@mizchi/mutator';

export default defineConfig({
  // 画面や通信を含まない、計算だけのコードを対象にする
  include: ['utils/**/*.ts', 'schemas/**/*.ts'],
  reporters: ['text', 'html'],
});
