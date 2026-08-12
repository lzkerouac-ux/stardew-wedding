import { defineConfig } from 'vite'

// base: './' 使构建产物使用相对路径，
// 这样部署到 GitHub Pages 子路径（用户名.github.io/仓库名/）时资源不会 404
export default defineConfig({
  base: './',
})
