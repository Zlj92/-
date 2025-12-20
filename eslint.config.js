// eslint.config.js
import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default defineConfig([
  // 忽略文件配置 - 修正：移除对象内的尾随逗号
  {
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**']  // <- 这里不要逗号
  },
  
  // JS 推荐配置
  js.configs.recommended,
  
  // Vue 基础配置
  ...pluginVue.configs['flat/essential'],
  
  // 自定义规则配置
  {
    files: ['**/*.{js,mjs,jsx,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser  // <- 这里不要逗号
      }
    },
    rules: {
      // 1. Prettier 风格配置
      'quotes': ['warn', 'single'],      // a. 单引号
      'semi': ['warn', 'never'],         // b. 不使用分号 - 修正：拼写错误
      'comma-dangle': ['warn', 'never'], // d. 不加对象|数组最后逗号
      'max-len': ['warn', {              // c. 每行宽度至多80字符
        code: 80,
        ignoreUrls: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
        ignoreRegExpLiterals: true
      }],
      
      // 2. vue组件名称多单词组成（忽略index.vue）
      'vue/multi-word-component-names': [
        'warn',
        {
          ignores: ['index']
        }
      ],
      
      // 3. props解构（关闭）
      'vue/no-setup-props-destructure': ['off'],
      
      // 4. 其他必要规则
      'no-undef': 'error'
    }
  }
])