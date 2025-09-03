import pluginJs from '@eslint/js';
import globals from 'globals';

import { defineConfig } from 'eslint/config';

export default defineConfig([
  pluginJs.configs.recommended,
  {
    files: ['src/**/*.js'],
    extends: ['js/recommended'],
    languageOptions: { globals: globals.node },
    rules: {
      'no-unused-vars': ['error', { args: 'none' }],
      'no-undef': 'error',
    },
  },
]);
