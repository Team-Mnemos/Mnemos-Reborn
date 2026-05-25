// 从 Vite 中引入 defineConfig；它能给配置对象提供类型提示和基础校验。
import { defineConfig } from 'vite';

// 引入 Vite 的 React 插件；它负责处理 React JSX、开发热更新等前端开发能力。
import react from '@vitejs/plugin-react';

// 导出 Vite 配置；Vite 在启动开发服务器或构建前端时会读取这个对象。
export default defineConfig({
  // plugins 用来启用 Vite 插件；这里启用 React 插件，让 Vite 能正确处理 React 项目。
  plugins: [react()],
});
