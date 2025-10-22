import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Bell, Mic, Volume2, Globe } from "lucide-react";

export default function Settings() {
  return (
    <div className="h-full overflow-auto pb-24 md:pb-0">
      <div className="border-b p-4 md:p-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your preferences and app settings
        </p>
      </div>

      <div className="p-4 md:p-6 space-y-6 max-w-3xl">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Appearance
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Theme</Label>
                <p className="text-sm text-muted-foreground">
                  Choose between light and dark mode
                </p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="browser-notifications">Browser Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications for task reminders
                </p>
              </div>
              <Switch id="browser-notifications" defaultChecked data-testid="switch-notifications" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="task-reminders">Task Reminders</Label>
                <p className="text-sm text-muted-foreground">
                  Get reminded about upcoming tasks
                </p>
              </div>
              <Switch id="task-reminders" defaultChecked data-testid="switch-task-reminders" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="event-reminders">Event Reminders</Label>
                <p className="text-sm text-muted-foreground">
                  Get reminded about upcoming events
                </p>
              </div>
              <Switch id="event-reminders" defaultChecked data-testid="switch-event-reminders" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Mic className="h-5 w-5" />
            Voice Assistant
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="voice-feedback">Voice Feedback</Label>
                <p className="text-sm text-muted-foreground">
                  Hear spoken responses to your commands
                </p>
              </div>
              <Switch id="voice-feedback" defaultChecked data-testid="switch-voice-feedback" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="continuous-listening">Continuous Listening</Label>
                <p className="text-sm text-muted-foreground">
                  Keep microphone active for multiple commands
                </p>
              </div>
              <Switch id="continuous-listening" data-testid="switch-continuous-listening" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Voice Commands</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mic className="h-3 w-3 text-primary" />
              </div>
              <div>
                <p className="font-medium">"Create task [title]"</p>
                <p className="text-muted-foreground">Add a new task</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mic className="h-3 w-3 text-primary" />
              </div>
              <div>
                <p className="font-medium">"Schedule event [title] at [time]"</p>
                <p className="text-muted-foreground">Add a calendar event</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mic className="h-3 w-3 text-primary" />
              </div>
              <div>
                <p className="font-medium">"Show my tasks"</p>
                <p className="text-muted-foreground">View all tasks</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mic className="h-3 w-3 text-primary" />
              </div>
              <div>
                <p className="font-medium">"What's on my calendar?"</p>
                <p className="text-muted-foreground">View upcoming events</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-muted/50">
          <h2 className="text-lg font-semibold mb-2">About MYPA</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Version 1.0.0 - Your voice-enabled personal assistant for tasks and scheduling
          </p>
          <Button variant="outline" size="sm" data-testid="button-help">
            Help & Support
          </Button>
        </Card>
      </div>
    </div>
  );
}
