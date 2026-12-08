import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';
import { ThemeToggle } from '../components/ThemeToggle';
import { useTodos } from '../hooks/useTodos';
import { loadTodos, saveTodos } from '../storage';
import { useTheme } from '../theme';
import { countDone, filterTodos, type Filter, type Todo } from '../todo';

const FILTERS: { value: Filter; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'active', label: '未完成' },
    { value: 'completed', label: '已完成' },
];

/**
 * 待办页：W13 的 TodoApp 换成「useTodos + 自己的持久化」。
 *
 * 抽 Hook 之后这个组件少掉的只有 5 个 handler 的函数体，
 * 留下来的两样东西恰好是「页面该管的」：
 *   ① localStorage 的读（惰性初值）与写（唯一一个 Effect）；
 *   ② 视图状态 filter、以及编辑用的 prompt 交互。
 *
 * ★ 状态边界：todos 住在本页 → 切到 ArchivePage 会卸载本组件、State 归零，
 *   能回到原样靠的是 localStorage。ArchivePage 不读盘，所以那边永远是空列表 ——
 *   这不是 bug，是本任务要验证的「各自独立的 State」。
 */
export function TodoPage(): JSX.Element {
    // 传 loadTodos 而不是 loadTodos()：惰性初始化，只在首帧读一次 localStorage
    const { todos, addTodo, toggleTodo, removeTodo, editTodo, clearCompleted } = useTodos(loadTodos);
    const [filter, setFilter] = useState<Filter>('all'); // 视图状态，不落盘

    const { theme } = useTheme();

    // ★ 持久化只有这一个 Effect：todos 变了就写一次
    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    // ★ W14 任务的第二个 memo 失效源：页面自己定义的 handleEdit。
    //   它要读 todos 才能拿到 prompt 的默认值，于是依赖数组里必须写 todos，
    //   todos 一变它就重建 —— 所有 TodoItem 的 onEdit 跟着变，memo 又白套了。
    //   解法是把「最新一份 todos」放进 ref：ref 的读发生在事件回调那一刻，
    //   拿到的永远是最新值，而函数本身的引用可以稳定一辈子。这是 React 官方的
    //   「latest ref」模式，不是绕开依赖数组的偏方（依赖数组里已经没有 todos 了）。
    const todosRef = useRef<Todo[]>(todos);
    todosRef.current = todos;

    const handleEdit = useCallback(
        (id: number): void => {
            const cur = todosRef.current.find((t) => t.id === id);
            const text = prompt('修改任务', cur === undefined ? '' : cur.text);
            if (text === null) return; // 点了取消
            editTodo(id, text);
        },
        [editTodo], // editTodo 来自 Hook 内的 useCallback，引用永久稳定 ⇒ 本函数也只创建一次
    );

    // ★ useMemo：把「数据 + 筛选值 → 该显示的列表」的换算结果缓存住。
    //   收益边界要说清楚：filterTodos 是一次 O(n) 的数组遍历，n 只有几条，
    //   省下的这点计算远小于一次重渲染的开销。真正省渲染的是 memo（它连 render 都不进），
    //   useMemo 省的是「函数执行」，两件事别混为一谈。
    const shown = useMemo(() => filterTodos(todos, filter), [todos, filter]);
    const done = useMemo(() => countDone(todos), [todos]);

    return (
        <main className={theme === 'dark' ? 'todo-card card-dark' : 'todo-card'}>
            <div className="todo-head">
                <h1>待办事项 V4.0</h1>
                <ThemeToggle />
            </div>

            <p className="back-link">
                <Link to="/">← 返回首页</Link>
                {'　'}
                <Link to="/archive">去 ArchivePage →</Link>
            </p>

            <TodoForm onAdd={addTodo} />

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
                onToggle={toggleTodo}
                onEdit={handleEdit}
                onRemove={removeTodo}
            />

            {done > 0 && (
                <button type="button" className="clear-btn" onClick={clearCompleted}>
                    清除已完成（{done}）
                </button>
            )}

            <p className="theme-now">当前主题：{theme === 'dark' ? '深色 dark' : '浅色 light'}</p>
            <p className="theme-now">数据来源：localStorage（刷新后仍在）</p>
        </main>
    );
}
