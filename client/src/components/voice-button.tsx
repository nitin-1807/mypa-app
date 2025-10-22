import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface VoiceButtonProps {
  isListening: boolean;
  onClick: () => void;
}

export function VoiceButton({ isListening, onClick }: VoiceButtonProps) {
  return (
    <Button
      size="icon"
      variant={isListening ? "default" : "secondary"}
      onClick={onClick}
      data-testid="button-voice"
      className={cn(
        "fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg md:h-16 md:w-16 z-50",
        isListening && "animate-pulse-ring"
      )}
    >
      {isListening ? (
        <Mic className="h-6 w-6 md:h-7 md:w-7" />
      ) : (
        <Mic className="h-6 w-6 md:h-7 md:w-7" />
      )}
      <span className="sr-only">
        {isListening ? "Stop listening" : "Start voice command"}
      </span>
    </Button>
  );
}

interface VoiceWaveformProps {
  isListening: boolean;
}

export function VoiceWaveform({ isListening }: VoiceWaveformProps) {
  if (!isListening) return null;

  return (
    <div className="fixed bottom-24 right-6 flex items-center gap-1 bg-card border border-card-border p-3 rounded-lg shadow-lg z-50" data-testid="voice-waveform">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="w-1 bg-primary rounded-full animate-wave"
          style={{
            height: "24px",
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}
