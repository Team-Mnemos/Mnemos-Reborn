// 从 React 包中引入 React 本体；这里配合 React.StrictMode 使用，用来帮助开发阶段发现潜在问题。
import React from 'react';

// 从 react-dom/client 中引入 ReactDOM；它负责把 React 组件挂载到浏览器页面中的真实 DOM 节点上。
import ReactDOM from 'react-dom/client';

// 引入项目的根组件 App；整个前端界面会从这个组件开始向下渲染。
import App from './App';

// 引入全局样式文件；Vite 会把这份 CSS 打包并应用到页面上。
import './styles.css';

// 找到 index.html 中 id 为 root 的 div，并把它交给 React 作为整个应用的挂载点。
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  // StrictMode 是 React 的开发辅助模式；它不会显示额外 UI，但会帮助我们更早发现不推荐的写法。
  <React.StrictMode>
    {/* 渲染 App 根组件；当前的欢迎页界面就是从 App 组件开始显示的。 */}
    <App />
  </React.StrictMode>,
);
