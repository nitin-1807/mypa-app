import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuickAddTask } from "@/components/quick-add-task";
import { TaskList } from "@/components/task-list";
import { TaskDialog } from "@/components/task-dialog";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Task, InsertTask } from "@shared/schema";
import { CheckSquare } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Tasks() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const { toast } = useToast();

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertTask) => apiRequest("POST", "/api/tasks", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setDialogOpen(false);
      toast({ title: "Task created successfully" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertTask> }) =>
      apiRequest("PATCH", `/api/tasks/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setDialogOpen(false);
      setEditingTask(undefined);
      toast({ title: "Task updated successfully" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Task deleted successfully" });
    },
  });

  const handleQuickAdd = (title: string) => {
    createMutation.mutate({
      title,
      priority: "medium",
      completed: false,
    });
  };

  const handleToggle = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      updateMutation.mutate({
        id,
        data: { completed: !task.completed },
      });
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleSubmit = (data: InsertTask) => {
    if (editingTask) {
      updateMutation.mutate({ id: editingTask.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const todayTasks = activeTasks.filter((task) => {
    if (!task.dueDate) return false;
    const today = new Date();
    const dueDate = new Date(task.dueDate);
    return (
      dueDate.getDate() === today.getDate() &&
      dueDate.getMonth() === today.getMonth() &&
      dueDate.getFullYear() === today.getFullYear()
    );
  });

  const overdueTasks = activeTasks.filter((task) => {
    if (!task.dueDate) return false;
    return new Date(task.dueDate) < new Date();
  });

  const upcomingTasks = activeTasks.filter((task) => {
    if (!task.dueDate) return true;
    return new Date(task.dueDate) >= new Date();
  });

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col pb-24 md:pb-0">
      <QuickAddTask onAdd={handleQuickAdd} onVoiceClick={() => {}} />

      <div className="flex-1 overflow-auto">
        {tasks.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title="No tasks yet"
            description="Get started by adding your first task using the input above or voice commands."
            actionLabel="Create Task"
            onAction={() => setDialogOpen(true)}
          />
        ) : (
          <Tabs defaultValue="all" className="p-4">
            <TabsList className="mb-6">
              <TabsTrigger value="all" data-testid="tab-all-tasks">
                All ({activeTasks.length})
              </TabsTrigger>
              <TabsTrigger value="today" data-testid="tab-today-tasks">
                Today ({todayTasks.length})
              </TabsTrigger>
              <TabsTrigger value="overdue" data-testid="tab-overdue-tasks">
                Overdue ({overdueTasks.length})
              </TabsTrigger>
              <TabsTrigger value="completed" data-testid="tab-completed-tasks">
                Completed ({completedTasks.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              {overdueTasks.length > 0 && (
                <TaskList
                  title="Overdue"
                  tasks={overdueTasks}
                  emptyMessage="No overdue tasks"
                  onToggle={handleToggle}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              )}
              <TaskList
                title="Active Tasks"
                tasks={upcomingTasks}
                emptyMessage="No active tasks"
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="today">
              <TaskList
                title="Due Today"
                tasks={todayTasks}
                emptyMessage="No tasks due today"
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="overdue">
              <TaskList
                title="Overdue Tasks"
                tasks={overdueTasks}
                emptyMessage="No overdue tasks"
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="completed">
              <TaskList
                title="Completed Tasks"
                tasks={completedTasks}
                emptyMessage="No completed tasks yet"
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>
          </Tabs>
        )}
      </div>

      <Button
        size="icon"
        className="fixed bottom-20 right-6 h-12 w-12 rounded-full shadow-lg md:hidden z-40"
        onClick={() => {
          setEditingTask(undefined);
          setDialogOpen(true);
        }}
        data-testid="button-add-task-fab"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <TaskDialog
        open={dialogOpen}
        task={editingTask}
        onClose={() => {
          setDialogOpen(false);
          setEditingTask(undefined);
        }}
        onSubmit={handleSubmit}
        isPending={createMutation.isPending || updateMutation.isPending}
      />
    </div>
  );
}
