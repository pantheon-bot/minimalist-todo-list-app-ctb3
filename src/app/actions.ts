'use server';

import { revalidatePath } from 'next/cache';
import db, { type NewTodo, type TodoUpdate } from '@/lib/db';

export async function getTodos() {
  return await db
    .selectFrom('todos')
    .selectAll()
    .orderBy('created_at', 'desc')
    .execute();
}

export async function createTodo(title: string, username: string) {
  if (!title.trim()) {
    throw new Error('Title is required');
  }

  if (!username.trim()) {
    throw new Error('Username is required');
  }

  const newTodo: NewTodo = {
    title: title.trim(),
    username: username.trim(),
    completed: false,
  };

  const result = await db
    .insertInto('todos')
    .values(newTodo)
    .executeTakeFirst();

  revalidatePath('/');
  return result;
}

export async function toggleTodo(id: number, completed: boolean) {
  const update: TodoUpdate = {
    completed,
  };

  await db
    .updateTable('todos')
    .set(update)
    .where('id', '=', id)
    .execute();

  revalidatePath('/');
}

export async function deleteTodo(id: number) {
  await db
    .deleteFrom('todos')
    .where('id', '=', id)
    .execute();

  revalidatePath('/');
}
