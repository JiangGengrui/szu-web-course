import { useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';
import { useTodos } from '../hooks/useTodos';
import { countDone, type Todo } from '../todo';

/**
 * ArchivePage —— W14 任务 1 的最小演示页。
 *
 * 它只做一件事：证明「调用同一个 Hook」不等于「共享同一份状态」。
 *   - 纯内存：不读 localStorage、也不写 localStorage（所以刷新即清空）；
 *   - 不做归档流程：没有「从待办里移过来」的入口，加不进去就是没有；
 *   - 复用 TodoForm / TodoList：只换数据来源，不改既有组件。
 *
 * ★ 这是本页最重要的一行：useTodos([]) 会在这里新建一份 useState。
 *   它跟 TodoPage 里那份是两个互不相干的 State，靠 Hook 名字相同不会连在一起。
 */
export function ArchivePage(): JSX.Element {
    const { todos, addTodo, toggleTodo, removeTodo, editTodo } = useTodos([]);
    const done = countDone(todos);

    // 与 TodoPage 同一套写法：编辑要读最新列表，就走 latest ref，别把 todos 塞进依赖数组。
    // 这里也验证了 memo 的前提没被漏掉 —— 少稳定这一个回调，本页的 memo 同样会失效。
    const todosRef = useRef<Todo[]>(todos);
    todosRef.current = todos;

    const handleEdit = useCallback(
        (id: number): void => {
            const cur = todosRef.current.find((t) => t.id === id);
            const text = prompt('修改归档任务', cur === undefined ? '' : cur.text);
            if (text === null) return;
            editTodo(id, text);
        },
        [editTodo],
    );

    return (
        <main className="todo-card">
            <h1>归档区（ArchivePage）</h1>
            <p className="page-lead">
                本页是 W14 的最小演示页：同样调用 <code>useTodos</code>，但数据只存在内存里，
                刷新即清空。它的任务不是「管理归档」，而是证明
                <strong>两页各自持有一份独立的 State</strong>。
            </p>

            <p className="back-link">
                <Link to="/">← 返回首页</Link>
                {'　'}
                <Link to="/todos">← 回待办清单</Link>
            </p>

            <TodoForm onAdd={addTodo} />

            <div className="filters">
                <span className="todo-count">
                    归档共 {todos.length} 项，已完成 {done} 项
                </span>
            </div>

            <TodoList
                todos={todos}
                emptyText="归档区为空（本页数据不落盘）"
                onToggle={toggleTodo}
                onEdit={handleEdit}
                onRemove={removeTodo}
            />

            <p className="theme-now">数据来源：内存（本页不读写 localStorage）</p>
        </main>
    );
}
