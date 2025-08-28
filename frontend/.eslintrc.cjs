module.exports = {
  root: true,
  extends: [
    'next/core-web-vitals',
    'plugin:jsx-a11y/recommended',
    'plugin:import/recommended',
    'prettier',
  ],
  plugins: ['jsx-a11y', 'import'],
  rules: {
    // --- Core JS best practices ---
    eqeqeq: ['error', 'always'],
    curly: ['error', 'all'],
    'no-var': 'error',
    'prefer-const': 'error',
    'no-alert': 'error',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-debugger': 'error',
    'prefer-template': 'warn',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'no-duplicate-imports': 'error',

    // --- Import hygiene ---
    'import/order': [
      'error',
      {
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
        groups: [['builtin', 'external'], 'internal', ['parent', 'sibling', 'index']],
      },
    ],
    'import/newline-after-import': ['error', { count: 1 }],
    'import/no-extraneous-dependencies': [
      'error',
      { devDependencies: ['**/*.test.js', '**/*.spec.js', '**/setupTests.js'] },
    ],

    // --- React JSX style (not covered by core-web-vitals) ---
    'react/self-closing-comp': 'error',
    'react/jsx-boolean-value': ['error', 'never'],
    'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
    'react/jsx-no-useless-fragment': 'warn',

    // --- Maintainability ---
    'spaced-comment': ['error', 'always', { exceptions: ['-'] }],
    'arrow-body-style': ['error', 'as-needed'],
    'object-shorthand': ['error', 'always'],
    'prefer-arrow-callback': 'error',
    'func-style': ['error', 'expression'],
    'max-lines': ['warn', { max: 500, skipBlankLines: true, skipComments: true }],
    complexity: ['warn', 10],
  },
  ignorePatterns: ['.next/', 'node_modules/', 'dist/'],
};
