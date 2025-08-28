module.exports = {
  root: true,
  env: { node: true, es2022: true },
  extends: [
    'plugin:import/recommended',
    'plugin:promise/recommended',
    'prettier'
  ],
  plugins: ['import', 'promise'],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module'
  },
  rules: {
    // --- Core correctness / safety ---
    eqeqeq: ['error', 'always'],
    'no-console': 'warn', // prefer fastify.log.*; keep as warn for now
    'no-debugger': 'error',
    'no-var': 'error',
    'prefer-const': 'error',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'no-undef': 'error',
    'no-redeclare': 'error',
    'no-unreachable': 'error',
    'no-constant-condition': ['error', { checkLoops: false }],
    'no-duplicate-imports': 'error',
    'no-eval': 'error',
    'no-implied-eval': 'error',
    'no-new-func': 'error',
    'prefer-promise-reject-errors': ['error', { allowEmptyReject: false }],

    'import/order': [
      'error',
      {
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
        groups: [
          ['builtin', 'external'],
          'internal',
          ['parent', 'sibling', 'index']
        ]
      }
    ],
    'import/newline-after-import': ['error', { count: 1 }],
    'import/no-extraneous-dependencies': [
      'error',
      { devDependencies: ['**/*.test.js', '**/*.spec.js', '**/scripts/**'] }
    ],

    // --- Promise / async hygiene ---
    'promise/no-return-wrap': 'error',
    'promise/no-nesting': 'warn',
    'promise/no-new-statics': 'error',
    'promise/no-promise-in-callback': 'warn',
    'promise/no-callback-in-promise': 'warn',
    'promise/valid-params': 'warn',
    'require-await': 'off'
  },
  ignorePatterns: ['node_modules/', 'dist/', 'coverage/']
};
