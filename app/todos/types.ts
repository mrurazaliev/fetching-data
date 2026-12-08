export type Todo = {
  id: number;
  name: string;
  description: string | null;
  isCompleted: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  owner: { id: number; name: string } | null;
  images: { id: number; url: string }[];
};

export type TodosResponse = {
  data: Todo[];
  totalCount: number;
};
