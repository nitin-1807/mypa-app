import { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoiceTranscriptProps {
  transcript: string;
  onClose: () => void;
}

export function VoiceTranscript({ transcript, onClose }: VoiceTranscriptProps) {
  useEffect(() => {
    if (transcript) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [transcript, onClose]);

  if (!transcript) return null;

  return (
    <div
      className="fixed top-20 left-1/2 -translate-x-1/2 max-w-md w-full mx-4 z-50 animate-in fade-in slide-in-from-top-2"
      data-testid="voice-transcript"
    >
      <div className="bg-card border border-card-border rounded-lg p-4 shadow-lg">
        <div className="flex items-start justify-between gap-2">
          <p className="text-lg font-medium flex-1">{transcript}</p>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
            data-testid="button-close-transcript"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Processing your command...
        </p>
      </div>
    </div>
  );
}
