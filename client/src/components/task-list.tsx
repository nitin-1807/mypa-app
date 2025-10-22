import type { Task } from "@shared/schema";
import { TaskCard } from "./task-card";

interface TaskListProps {
  title: string;
  tasks: Task[];
  emptyMessage: string;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskList({
  title,
  tasks,
  emptyMessage,
  onToggle,
  onEdit,
  onDelete,
}: TaskListProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold px-4">{title}</h2>
      {tasks.length === 0 ? (
        <div className="text-center py-12 px-4">
          <p className="text-muted-foreground">{emptyMessage}</p>
        </div>
      ) : (
        <div className="space-y-2 px-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
