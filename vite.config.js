import { defineConfig } from 'vite'
import { readdirSync, mkdirSync, copyFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

function copyDirSync(src, dest) {
  mkdirSync(dest, { recursive: true })
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    const srcPath = join(src, entry.name)
    const destPath = join(dest, entry.name)
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath)
    } else {
      copyFileSync(srcPath, destPath)
    }
  }
}

// base: './' 使构建产物使用相对路径，
// 这样部署到 GitHub Pages 子路径（用户名.github.io/仓库名/）时资源不会 404
export default defineConfig({
  base: './',
  build: {
    // 不清空 dist，避免触发批量删除的安全限制；
    // closeBundle 插件会在构建完成后覆盖/合并 assets 目录
    emptyOutDir: false,
  },
  plugins: [
    {
      name: 'copy-assets-to-dist',
      // 构建完成后把源 assets/ 目录整体复制到 dist/assets/，
      // 保证运行时动态加载的图片、音乐、分享封面等资源在部署后都能访问
      closeBundle() {
        copyDirSync(join(__dirname, 'assets'), join(__dirname, 'dist', 'assets'))
      },
    },
  ],
})
