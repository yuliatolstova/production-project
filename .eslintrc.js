module.exports = {
    env: {
        jest: true,
        browser: true,
        es6: true,
    },
    parser: '@typescript-eslint/parser',
    extends: ['plugin:jest/recommended', 'plugin:i18next/recommended', 'plugin:storybook/recommended'],
    plugins: [
        'i18next',
        'react',
        '@typescript-eslint',
    ],
    rules: {
        'jest/no-disabled-tests': 'warn',
        'jest/no-focused-tests': 'error',
        'jest/no-identical-title': 'error',
        'jest/prefer-to-have-length': 'warn',
        'jest/valid-expect': 'error',
        'i18next/no-literal-string': ['error', {
            markupOnly: true,
            ignoreAttribute: ['to', 'data-testid']
        }],
        'storybook/no-renderer-packages': 'off',
    },
    overrides: [
        {
            files: ['**/*.test.ts', '**/*.test.tsx'],
            rules: {
                'i18next/no-literal-string': 'off',
            },
        }
    ]
};