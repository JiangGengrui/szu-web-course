import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteNav } from './components/SiteNav';
import { ArchivePage } from './pages/ArchivePage';
import { HomePage } from './pages/HomePage';
import { TodoPage } from './pages/TodoPage';
import { NotFoundPage } from './pages/NotFoundPage';

/**
 * App 只做三件事：套路由器、放导航、把 URL 映射到页面。
 * 没有业务状态 —— 这正是路由该待的地方：越靠上越稳定，越不容易被页面切换牵连。
 *
 * ★ BrowserRouter 必须在 Routes 和所有 Link/NavLink 之外：
 *   Link 靠路由上下文算 href，NavLink 靠它算 isActive；写在路由外会直接抛
 *   「useNavigate() may be used only in the context of a <Router>」。
 *
 * ★ W14 新增 /archive：它和 /todos 是两条平级 Route，
 *   从 /todos 切过去时 TodoPage 会被卸载 —— 两页的 State 天然隔离。
 */
export function App(): JSX.Element {
    return (
        <BrowserRouter>
            <SiteNav />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/todos" element={<TodoPage />} />
                <Route path="/archive" element={<ArchivePage />} />
                {/* path="*" 必须放在最后：它是兜底，不是某个具体路径 */}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}
