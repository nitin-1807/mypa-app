import { useState } from "react";
import { Plus, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface QuickAddTaskProps {
  onAdd: (title: string) => void;
  onVoiceClick: () => void;
}

export function QuickAddTask({ onAdd, onVoiceClick }: QuickAddTaskProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="sticky top-0 z-10 bg-background/95 backdrop-blur p-4 border-b">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder="Add a task... (or use voice)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-10 pr-20"
            data-testid="input-quick-add-task"
          />
          <div className="absolute right-1 top-1 flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onVoiceClick}
              className="h-8 w-8"
              data-testid="button-quick-voice"
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Button
              type="submit"
              size="icon"
              className="h-8 w-8"
              disabled={!title.trim()}
              data-testid="button-add-task"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
