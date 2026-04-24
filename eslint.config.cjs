// @ts-check
'use strict';

module.exports = [
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      // Boundary rules will be added in Phase 8
      'no-console': 'warn',
    },
  },
];
