module.exports = {
  extends: ['stylelint-config-standard'],
  // add your custom config here
  // https://stylelint.io/user-guide/configuration
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        // Tailwind CSS v3
        ignoreAtRules: ['tailwind', 'config', 'apply', 'layer'],
      },
    ],
    'import-notation': 'string',
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global', 'deep'],
      },
    ],
  },
  overrides: [
    {
      // .css に使うと中身が読まれず、違反が見つからない
      files: ['**/*.{html,vue}'],
      customSyntax: 'postcss-html',
    },
  ],
};
