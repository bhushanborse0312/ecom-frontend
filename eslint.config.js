// eslint.config.js
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import prettier from 'eslint-plugin-prettier';

export default tseslint.config(js.configs.recommended, ...tseslint.configs.recommended, {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
        parserOptions: {
            project: './tsconfig.eslint.json', // 👈 use dedicated ESLint tsconfig
            tsconfigRootDir: import.meta.dirname,
        },
    },
    plugins: {
        react: reactPlugin,
        prettier,
    },
    rules: {
        'prettier/prettier': 'error',
        'react/react-in-jsx-scope': 'off', // React 17+ no need to import React
        '@typescript-eslint/no-unused-vars': 'off',
        '@typescript-eslint/no-empty-object-type': 'off',
    },
});
