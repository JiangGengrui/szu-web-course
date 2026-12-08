import { Link, useLocation } from 'react-router-dom';

/**
 * 兜底页：`path="*"` 命中。
 *
 * 为什么要把「用户实际输入的路径」显示出来：404 最容易踩的坑是
 * 「我明明写了 /todos 却还是 404」—— 多半是大小写、尾斜杠或拼错。
 * 把 location.pathname 原样打出来，一眼就能看出路由表和地址栏差在哪。
 * 这个值是 useLocation 从路由上下文取的，不需要读 window.location。
 */
export function NotFoundPage(): JSX.Element {
    const { pathname } = useLocation();

    return (
        <main className="todo-card page-404">
            <p className="code-404">404</p>
            <h1>这个页面不存在</h1>
            <p className="page-lead">
                路由表里没有 <code>{pathname}</code> 这一条，所以命中了 <code>path="*"</code> 兜底分支。
            </p>
            <p className="home-actions">
                <Link className="btn-primary" to="/">
                    回到首页
                </Link>
            </p>
        </main>
    );
}
