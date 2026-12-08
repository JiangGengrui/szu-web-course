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
            <h1>待办事项 V4.0</h1>
            <p className="page-lead">
                W14 在 V4.0 RC 上做工程完善：把增删改抽成 useTodos，新建 ArchivePage 验证两页状态互不干扰，
                再用 React.memo / useCallback / useMemo 处理重渲染。
            </p>

            <ul className="home-list">
                <li>
                    <code>/</code> 当前页 —— 说明与导航入口
                </li>
                <li>
                    <code>/todos</code> 待办清单，数据从 localStorage 恢复
                </li>
                <li>
                    <code>/archive</code> 归档区演示页，纯内存、刷新即清空
                </li>
                <li>
                    <code>其他任何路径</code> 兜底 404 页
                </li>
            </ul>

            <p className="home-actions">
                <Link className="btn-primary" to="/todos">
                    进入待办清单 →
                </Link>
                {'　'}
                <Link className="btn-primary" to="/archive">
                    归档区 →
                </Link>
            </p>
        </main>
    );
}
