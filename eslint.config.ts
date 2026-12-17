import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import storybook from 'eslint-plugin-storybook'

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/storybook-static/**', '**/coverage/**', '!.storybook']),

  pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommended,
  ...storybook.configs['flat/recommended'],

  {
    rules: {
      // Com props opcionais em TypeScript, undefined já é o padrão
      'vue/require-default-prop': 'off',
    },
  },

  {
    // Componentes do design system têm nomes curtos (Button, Input, Select...)
    files: ['src/design-system/components/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },

  skipFormatting,
)
