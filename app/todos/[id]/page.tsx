import Link from "next/link";
import { notFound } from "next/navigation";
import type { Todo } from "../types";

const API = "https://to-dos-api.softclub.tj";

async function getTodo(id: string): Promise<Todo | null> {
  const res = await fetch(`${API}/api/todos/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Не удалось загрузить задачу");
  return res.json();
}

export default async function TodoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const todo = await getTodo(id);

  if (!todo) notFound();

  return (
    <main className="mx-auto max-w-xl p-8">
      <Link href="/todos" className="underline">
        ← Назад
      </Link>

      <h1 className="mt-4 text-2xl font-bold">{todo.name}</h1>
      <p className="text-gray-600">{todo.description}</p>

      <ul className="mt-4 space-y-1">
        <li>Статус: {todo.isCompleted ? "✅ Выполнено" : "⬜ Не выполнено"}</li>
        <li>Приоритет: {todo.priority}</li>
        <li>Срок: {todo.dueDate ?? "—"}</li>
        <li>Автор: {todo.owner?.name ?? "—"}</li>
      </ul>

      <div className="mt-4 flex gap-2">
        {todo.images.map((img) => (
          <img key={img.id} src={img.url} alt={todo.name} className="h-32 w-32 rounded object-cover" />
        ))}
      </div>
    </main>
  );
}
