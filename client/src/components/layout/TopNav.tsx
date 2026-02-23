import { ChevronLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useDemo } from "@/contexts/DemoContext";

interface TopNavProps {
  title: string;
  showBack?: boolean;
  backTo?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export function TopNav({ title, showBack = false, backTo = "/", onBack, rightAction }: TopNavProps) {
  const { platform } = useDemo();
  const [_, setLocation] = useLocation();

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBack) {
      onBack();
    } else if (backTo) {
      setLocation(backTo);
    } else {
      window.history.back();
    }
  };

  return (
    <div className={`bg-background text-foreground z-30 sticky top-0 flex items-center justify-between px-4 py-3 shadow-sm border-b border-border transition-all`}>
      <div className="w-10 flex items-center justify-start">
        {showBack && (
          <button 
            onClick={handleBack}
            className="p-1 -ml-1 rounded-full hover:bg-neutral-100 transition-colors text-primary"
            data-testid="button-back"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
      </div>
      
      <div className={`flex-1 flex items-center justify-start pl-2`}>
        <div className="font-extrabold text-xl tracking-tight flex items-center">
          <span className="text-primary">ROADWAY</span>
          <span className="text-brand-pink ml-1">MOVING</span>
        </div>
      </div>
      
      <div className="w-10 flex justify-end">
        {rightAction}
      </div>
    </div>
  );
}
