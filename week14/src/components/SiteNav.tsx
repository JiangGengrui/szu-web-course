import { NavLink } from 'react-router-dom';

/**
 * 站点导航：整个应用唯一的「当前在哪一页」指示器。
 *
 * 用 NavLink 而不是 Link：NavLink 会拿到一个 isActive，
 * 不用自己 useLocation 再和 to 比对一遍（那样还得处理子路由前缀、尾斜杠）。
 *
 * ★ "/" 必须加 end：否则 /todos 也「以 / 开头」，首页会一直亮着、两处同时高亮。
 */
function navClass({ isActive }: { isActive: boolean }): string {
    return isActive ? 'nav-link active' : 'nav-link';
}

export function SiteNav(): JSX.Element {
    return (
        <nav className="site-nav" aria-label="主导航">
            <NavLink to="/" end className={navClass}>
                首页
            </NavLink>
            <NavLink to="/todos" className={navClass}>
                待办清单
            </NavLink>
            <NavLink to="/archive" className={navClass}>
                归档区
            </NavLink>
        </nav>
    );
}
