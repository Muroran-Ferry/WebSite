module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // 本文に URL などの長い行があってもよい（#123 を含む行からは footer として扱われる）
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
    // 「Git フックを…」のような、英大文字で始まる日本語の件名を止めない
    'subject-case': [0],
  },
};
