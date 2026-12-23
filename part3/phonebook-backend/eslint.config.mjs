import js from '@eslint/js'
import globals from 'globals'
import stylistic from '@stylistic/eslint-plugin'

export default [
  // dist is the built frontend, so it is not checked.
  { ignores: ['dist/**'] },

  // ESLint's own recommended rules. These find bugs, such as unused variables.
  js.configs.recommended,

  {
    files: ['**/*.js'],
    languageOptions: {
      // The backend uses require and module.exports.
      sourceType: 'commonjs',
      // Node's own variables, such as process and console.
      globals: globals.node,
    },
    plugins: { '@stylistic': stylistic },
    rules: {
      // Style rules
      '@stylistic/indent': ['error', 2],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'never'],
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/arrow-spacing': ['error', { before: true, after: true }],

      // Use === instead of ==
      eqeqeq: 'error',
    },
  },
]
