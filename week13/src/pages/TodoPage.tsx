import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';
import { ThemeToggle } from '../components/ThemeToggle';
import { loadTodos, saveTodos } from '../storage';
import { useTheme } from '../theme';
import {
    countDone,
    filterTodos,
    withAdded,
    withCleared,
    withRemoved,
    withToggled,
    withUpdated,
    type Filter,
    type Todo,
} from '../todo';

const FILTERS: { value: Filter; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'active', label: '未完成' },
    { value: 'completed', label: '已完成' },
];

/**
 * 待办页：由 W12 的 TodoApp 原样搬迁而来（业务逻辑、持久化 Effect、Context 消费都没动），
 * 只多了一个「返回首页」的 Link。
 *
 * ★ 状态边界看清楚：todos 住在这一页里，所以「切到首页」会卸载本组件、State 归零；
 *   能回到原样靠的是 localStorage —— 再次进入 /todos 时 useState 的惰性初始化会把数据读回来。
 *   这跟「主题」不一样，主题住在外层 ThemeProvider，切页根本不卸载，所以连读盘都不需要。
 */
export function TodoPage(): JSX.Element {
    // 传函数而不是 loadTodos() 的结果：这是惰性初始化，只在首次渲染读一次 localStorage。
    const [todos, setTodos] = useState<Todo[]>(loadTodos);
    const [filter, setFilter] = useState<Filter>('all'); // 视图状态，不落盘

    const { theme } = useTheme();

    // ★ 持久化只有这一个 Effect：todos 变了就写一次。
    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    // 唯一修改 State 的出口：只管改 State，落盘交给上面的 Effect
    function commit(next: Todo[]): void {
        setTodos(next);
    }

    function handleAdd(text: string): void {
        commit(withAdded(todos, text));
    }

    function handleToggle(id: number): void {
        commit(withToggled(todos, id));
    }

    function handleRemove(id: number): void {
        commit(withRemoved(todos, id));
    }

    function handleEdit(id: number): void {
        const cur = todos.find((t) => t.id === id);
        const text = prompt('修改任务', cur === undefined ? '' : cur.text);
        if (text === null) return; // 点了取消
        commit(withUpdated(todos, id, text));
    }

    function handleClear(): void {
        commit(withCleared(todos));
    }

    const shown = filterTodos(todos, filter);
    const done = countDone(todos);

    return (
        <main className={theme === 'dark' ? 'todo-card card-dark' : 'todo-card'}>
            <div className="todo-head">
                <h1>待办事项 V4.0 RC</h1>
                <ThemeToggle />
            </div>

            <p className="back-link">
                <Link to="/">← 返回首页</Link>
            </p>

            <TodoForm onAdd={handleAdd} />

            <div className="filters">
                {FILTERS.map((f) => (
                    <button
                        key={f.value}
                        type="button"
                        className={f.value === filter ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setFilter(f.value)}
                    >
                        {f.label}
                    </button>
                ))}
                <span className="todo-count">
                    共 {todos.length} 项，已完成 {done} 项
                </span>
            </div>

            <TodoList
                todos={shown}
                emptyText={filter === 'all' ? '暂无任务' : '这个筛选下没有任务'}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onRemove={handleRemove}
            />

            {done > 0 && (
                <button type="button" className="clear-btn" onClick={handleClear}>
                    清除已完成（{done}）
                </button>
            )}

            <p className="theme-now">当前主题：{theme === 'dark' ? '深色 dark' : '浅色 light'}</p>
        </main>
    );
}
