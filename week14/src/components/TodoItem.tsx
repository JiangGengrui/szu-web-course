import { memo } from 'react';
import type { Todo } from '../todo';

export interface TodoItemProps {
    todo: Todo;
    onToggle: (id: number) => void;
    onEdit: (id: number) => void;
    onRemove: (id: number) => void;
}

/**
 * 叶子组件：只回答「一条任务长什么样」。
 * 它自己不改任何数据 —— 三个动作都通过 props 里的回调往上传，
 * 真正的修改在页面里交给 withToggled / withRemoved / withUpdated。
 *
 * ★ W14 任务 2 第 1 步：外面套一层 memo。
 *   memo 做的事只有一件：拿「上一次的 props」和「这一次的 props」逐字段浅比较，
 *   全相等就复用上次的渲染结果、跳过本次 render。它比较的是 props 的引用，
 *   所以真正能不能省下来，取决于上游有没有把 props 每次都换成新引用 —— 这一条
 *   是本周实测踩到的坑（见 report：只加 memo 时重渲染次数一次没少）。
 *
 * ★ memo 不是 Hook：它是高阶组件，包在组件外面、返回一个新组件；
 *   Hook 是「在函数体内部调用、由 React 按调用顺序记账」的 API。两者层级不同：
 *   memo 决定「要不要进入这个组件」，Hook 决定「进去之后怎么存状态」。
 */
export const TodoItem = memo(function TodoItem({
    todo,
    onToggle,
    onEdit,
    onRemove,
}: TodoItemProps): JSX.Element {
    console.log('[render] TodoItem', todo.id, todo.text);
    return (
        <li className={todo.completed ? 'done' : ''}>
            <span onClick={() => onToggle(todo.id)}>{todo.text}</span>
            <button type="button" className="edit-btn" onClick={() => onEdit(todo.id)}>
                ✎
            </button>
            <button type="button" className="del-btn" onClick={() => onRemove(todo.id)}>
                <span>×</span>
            </button>
        </li>
    );
});
