import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ThemeProvider } from './theme';
import './style.css';

// 唯一一处「碰 DOM」的地方：把 React 挂到页面上。
const root = document.getElementById('root');
if (root === null) throw new Error('index.html 里缺少挂载点 #root');

createRoot(root).render(
    <StrictMode>
        {/* ★ ThemeProvider 必须留在 BrowserRouter 外层（App 里才套 BrowserRouter）。
            塞进 App 内部也「能跑」，但语义就变成「主题属于路由的一部分」；
            现在这个位置明确表达：主题是应用级状态，页面怎么切都不影响它。
            ——验收「切页后主题是否保持」时，这一层位置就是决定性的。 */}
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </StrictMode>,
);

console.log('[app] 待办事项 V4.0（自定义 Hook + 渲染优化）已启动');
