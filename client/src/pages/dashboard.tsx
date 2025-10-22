import { useQuery } from "@tanstack/react-query";
import { CheckSquare, Calendar, TrendingUp, Target } from "lucide-react";
import { StatsCard } from "@/components/stats-card";
import { TaskCard } from "@/components/task-card";
import { EventCard } from "@/components/event-card";
import { EmptyState } from "@/components/empty-state";
import type { Task, Event } from "@shared/schema";
import { format, isToday, isTomorrow, parseISO } from "date-fns";

export default function Dashboard() {
  const { data: tasks = [], isLoading: loadingTasks } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: events = [], isLoading: loadingEvents } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const todayTasks = tasks.filter(
    (task) => task.dueDate && isToday(new Date(task.dueDate))
  );

  const upcomingEvents = events
    .filter((event) => new Date(event.startTime) >= new Date())
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
    .slice(0, 3);

  const completedTasks = tasks.filter((task) => task.completed);
  const completionRate = tasks.length > 0
    ? Math.round((completedTasks.length / tasks.length) * 100)
    : 0;

  if (loadingTasks || loadingEvents) {
    return (
      <div className="p-4 md:p-6 space-y-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 md:pb-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-muted-foreground">
          {format(new Date(), "EEEE, MMMM d, yyyy")}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Tasks"
          value={tasks.length}
          icon={CheckSquare}
          description={`${tasks.length - completedTasks.length} active`}
        />
        <StatsCard
          title="Completed"
          value={completedTasks.length}
          icon={Target}
          description={`${completionRate}% completion rate`}
        />
        <StatsCard
          title="Today"
          value={todayTasks.length}
          icon={TrendingUp}
          description="tasks due today"
        />
        <StatsCard
          title="Events"
          value={upcomingEvents.length}
          icon={Calendar}
          description="upcoming events"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Today's Tasks</h2>
          {todayTasks.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="No tasks for today"
              description="You're all caught up! Use voice commands to add new tasks."
            />
          ) : (
            <div className="space-y-2">
              {todayTasks.slice(0, 5).map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={() => {}}
                  onEdit={() => {}}
                  onDelete={() => {}}
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Upcoming Events</h2>
          {upcomingEvents.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title="No upcoming events"
              description="Your calendar is clear. Add events using voice or the calendar page."
            />
          ) : (
            <div className="space-y-2">
              {upcomingEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onEdit={() => {}}
                  onDelete={() => {}}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
