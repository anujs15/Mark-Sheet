import js from '@eslint/js' // Import ESLint JavaScript configuration
import globals from 'globals' // Import global variables definitions
import reactHooks from 'eslint-plugin-react-hooks' // Import React hooks linting rules
import reactRefresh from 'eslint-plugin-react-refresh' // Import React refresh linting rules
import { defineConfig, globalIgnores } from 'eslint/config' // Import ESLint configuration utilities

// Export the ESLint configuration
export default defineConfig([
  globalIgnores(['dist']), // Ignore the dist directory
  {
    files: ['**/*.{js,jsx}'], // Apply to JS and JSX files
    extends: [
      js.configs.recommended, // Use recommended JS rules
      reactHooks.configs['recommended-latest'], // Use recommended React hooks rules
      reactRefresh.configs.vite, // Use Vite-specific React refresh rules
    ],
    languageOptions: {
      ecmaVersion: 2020, // Set ECMAScript version
      globals: globals.browser, // Add browser globals
      parserOptions: {
        ecmaVersion: 'latest', // Use latest ECMAScript features
        ecmaFeatures: { jsx: true }, // Enable JSX
        sourceType: 'module', // Treat files as ES modules
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }], // Allow unused variables starting with capital letters or underscores
    },
  },
])
