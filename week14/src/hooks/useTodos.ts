// ============================================================
// useTodos —— W14 任务 1：把「增删改」的复用单位从组件下沉到 Hook
//
// 它解决的问题很具体：TodoPage 和 ArchivePage 都要「拿一份列表 + 改它」。
// 抽之前只能复制 5 个 handler；抽之后两页各写一行 useTodos(...)，
// 逻辑只有一份实现。
//
// ★ 关键边界：它「只复用逻辑，不共享状态」。
//   useState 是在每个调用 useTodos 的组件内部各自建立的，
//   所以两页各自持有一份 todos，互不可见。想共享必须把状态提到共同祖先（任务 3）。
//
// ★ 它不负责持久化：落盘（localStorage）是页面的事，
//   因为「哪些数据值得存、什么时候存」是页面的业务决定，不是 Hook 的通用能力。
//   本 Hook 只做「内存里怎么改」。
// ============================================================

import { useCallback, useState } from 'react';
import { withAdded, withCleared, withRemoved, withToggled, withUpdated, type Todo } from '../todo';

export interface UseTodosResult {
    todos: Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: number) => void;
    removeTodo: (id: number) => void;
    /** 既有 TodoPage 的「编辑」功能要用，不提供就得在页面里重新拼 withUpdated */
    editTodo: (id: number, text: string | null) => void;
    clearCompleted: () => void;
}

/**
 * @param initial 初值或惰性初值函数（透传给 useState，所以传 loadTodos 时只在首帧读一次盘）
 */
export function useTodos(initial: Todo[] | (() => Todo[])): UseTodosResult {
    const [todos, setTodos] = useState<Todo[]>(initial);

    // 五个操作一律用函数式更新 setTodos(prev => ...)：
    // 拿的是「最新的 State」，而不是本次渲染闭包里那份可能已经过期的 todos。
    // 连续两次 addTodo 时，如果用 setTodos(withAdded(todos, ...))，
    // 第二次会用同一个旧 todos 计算，第一次的结果被覆盖 —— 函数式更新能避开这个坑。
    //
    // ★ useCallback 为什么必须写在 Hook 内部：
    //   页面拿不到 setTodos，没法自己在外面包一层 useCallback。
    //   函数引用能不能稳定，只能由「定义它的这一层」决定 —— 所以这一步只能在 Hook 里做。
    //
    // ★ 依赖数组写 [] 是「算过的」，不是漏写：
    //   函数体里只用到 setTodos（React 保证它的引用永久不变）和模块级纯函数，
    //   不读 todos、不读 props。用函数式更新正是为了让依赖表能空着。
    //   一旦写成 setTodos(withAdded(todos, text))，就必须让 todos 进依赖数组，
    //   否则拿的是首次渲染那一帧的 todos，加第二条时第一条会消失。
    const addTodo = useCallback((text: string): void => {
        setTodos((prev) => withAdded(prev, text));
    }, []);

    const toggleTodo = useCallback((id: number): void => {
        setTodos((prev) => withToggled(prev, id));
    }, []);

    const removeTodo = useCallback((id: number): void => {
        setTodos((prev) => withRemoved(prev, id));
    }, []);

    const editTodo = useCallback((id: number, text: string | null): void => {
        setTodos((prev) => withUpdated(prev, id, text));
    }, []);

    const clearCompleted = useCallback((): void => {
        setTodos((prev) => withCleared(prev));
    }, []);

    return { todos, addTodo, toggleTodo, removeTodo, editTodo, clearCompleted };
}
