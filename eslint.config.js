import globals from 'globals';
import pluginJs from '@eslint/js';

export default [
  { files: ['**/*.mjs', '**/*.js'] },
  { languageOptions: { globals: globals.node, ecmaVersion: 2022, sourceType: 'module' } },
  pluginJs.configs.recommended,
];