import { getTodos } from './actions';
import { AddTodoForm } from '@/components/add-todo-form';
import { TodoItem } from '@/components/todo-item';
import { CheckSquare } from 'lucide-react';

export default async function Home() {
  const todos = await getTodos();
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 p-8 font-sans dark:bg-zinc-950">
      <main className="w-full max-w-2xl">
        <div className="mb-8 flex items-center gap-3">
          <CheckSquare className="h-8 w-8 text-zinc-900 dark:text-zinc-100" />
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Todo List
          </h1>
        </div>

        <div className="mb-6">
          <AddTodoForm />
        </div>

        {todos.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No todos yet. Add one above to get started!
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
              <span>{todos.length} {todos.length === 1 ? 'task' : 'tasks'}</span>
              <span>{completedCount} completed</span>
            </div>
            <div className="space-y-2">
              {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
