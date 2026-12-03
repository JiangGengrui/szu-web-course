import { Link } from 'react-router-dom';

/**
 * 首页：只负责「介绍 + 指路」，不持有任何 Todo 状态。
 *
 * 为什么不把待办列表也放首页：路由的意义就是「一个 URL 对应一个视图」。
 * 首页若是把列表也塞进来，/todos 就成了重复实现，两处渲染同一份数据，
 * 迟早出现「首页删了、待办页还显示」这种不一致。
 */
export function HomePage(): JSX.Element {
    return (
        <main className="todo-card page-home">
            <h1>待办事项 V4.0 RC</h1>
            <p className="page-lead">
                这一版在 W12 的 React 工程上只做一件事：接入 React Router，把单页拆成三个路由页面。
                待办业务组件（表单、列表、条目、主题切换）与 localStorage 持久化一行都没改。
            </p>

            <ul className="home-list">
                <li>
                    <code>/</code> 当前页 —— 说明与导航入口
                </li>
                <li>
                    <code>/todos</code> 待办清单，数据从 localStorage 恢复
                </li>
                <li>
                    <code>其他任何路径</code> 兜底 404 页
                </li>
            </ul>

            <p className="home-actions">
                <Link className="btn-primary" to="/todos">
                    进入待办清单 →
                </Link>
            </p>
        </main>
    );
}
