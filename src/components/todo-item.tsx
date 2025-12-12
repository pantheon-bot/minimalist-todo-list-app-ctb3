'use client';

import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { toggleTodo, deleteTodo } from '@/app/actions';
import type { Todo } from '@/lib/db';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isPending, setIsPending] = useState(false);

  const handleToggle = async () => {
    setIsPending(true);
    try {
      await toggleTodo(todo.id, !todo.completed);
    } finally {
      setIsPending(false);
    }
  };

  const handleDelete = async () => {
    setIsPending(true);
    try {
      await deleteTodo(todo.id);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={handleToggle}
        disabled={isPending}
        className="h-5 w-5"
      />
      <div className="flex-1">
        <div
          className={`text-sm ${
            todo.completed
              ? 'text-zinc-400 line-through dark:text-zinc-600'
              : 'text-zinc-900 dark:text-zinc-100'
          }`}
        >
          {todo.title}
        </div>
        <div className="text-xs text-zinc-500 dark:text-zinc-500 mt-0.5">
          by {todo.username}
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        disabled={isPending}
        className="h-8 w-8 text-zinc-400 hover:text-red-500 dark:text-zinc-600 dark:hover:text-red-400"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
