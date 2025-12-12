'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { createTodo } from '@/app/actions';

export function AddTodoForm() {
  const [title, setTitle] = useState('');
  const [username, setUsername] = useState('');
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !username.trim()) return;

    setIsPending(true);
    try {
      await createTodo(title, username);
      setTitle('');
      setUsername('');
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Your name"
          disabled={isPending}
          className="w-48"
        />
        <Input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          disabled={isPending}
          className="flex-1"
        />
        <Button type="submit" disabled={isPending || !title.trim() || !username.trim()}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
