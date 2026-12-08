import Link from "next/link";
import type { TodosResponse } from "./types";

const API = "https://to-dos-api.softclub.tj";

async function getTodos() {
  const res = await fetch(`${API}/api/todos?pageSize=20`);
  if (!res.ok) throw new Error("Не удалось загрузить задачи");
  const data: TodosResponse = await res.json();
  return data;
}

export default async function TodosPage() {
  const { data: todos, totalCount } = await getTodos();
  const done = todos.filter((t) => t.isCompleted).length;

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-bold">Todo</h1>
      <p className="mb-4 text-gray-500">
        Выполнено {done} из {todos.length} (всего в базе: {totalCount})
      </p>

      <ul className="space-y-2">
        {todos.map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded border p-3">
            {t.images[0] && (
              <img src={t.images[0].url} alt={t.name} className="h-12 w-12 rounded object-cover" />
            )}
            <div className="flex-1">
              <Link
                href={`/todos/${t.id}`}
                className={t.isCompleted ? "text-gray-400 line-through" : "font-semibold"}
              >
                {t.name}
              </Link>
              <p className="text-sm text-gray-500">{t.description}</p>
            </div>
            <span className="text-sm">{t.priority}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
