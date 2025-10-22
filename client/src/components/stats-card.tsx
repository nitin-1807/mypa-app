import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
}

export function StatsCard({ title, value, icon: Icon, description }: StatsCardProps) {
  const testId = `stat-${title.toLowerCase().replace(/\s/g, '-')}`;
  
  return (
    <Card className="p-6 hover-elevate transition-all" data-testid={`card-${testId}`}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold" data-testid={testId}>
            {value}
          </p>
          {description && (
            <p className="text-xs text-muted-foreground" data-testid={`${testId}-description`}>
              {description}
            </p>
          )}
        </div>
        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </Card>
  );
}
