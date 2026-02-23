import { useDemo } from "@/contexts/DemoContext";
import { ReactNode } from "react";
import { Battery, Wifi, Signal } from "lucide-react";
import { DemoPanel } from "./DemoPanel";

interface MobileFrameProps {
  children: ReactNode;
}

export function MobileFrame({ children }: MobileFrameProps) {
  const { platform } = useDemo();

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="relative mx-auto w-full max-w-[400px] h-[850px] max-h-[90vh] bg-black rounded-[3rem] shadow-2xl overflow-hidden border-[8px] border-black ring-1 ring-neutral-800">
        
        {/* Notch / Dynamic Island placeholder */}
        {platform === "ios" && (
          <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50">
            <div className="w-1/3 h-6 bg-black rounded-b-3xl"></div>
          </div>
        )}

        {/* Screen Content Area */}
        <div className="relative w-full h-full bg-background flex flex-col overflow-hidden rounded-[2.2rem]">
          
          {/* Status Bar */}
          <div className={`h-12 w-full flex justify-between items-end px-6 pb-2 text-xs font-medium z-40 bg-background/80 backdrop-blur-md ${platform === "ios" ? "text-foreground" : "text-foreground"}`}>
            <div className="flex-1">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            {platform === "ios" ? (
              <div className="flex items-center gap-1.5 flex-1 justify-end">
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-4 h-4" />
              </div>
            ) : (
              <div className="flex items-center gap-1 flex-1 justify-end">
                <Wifi className="w-3.5 h-3.5" />
                <Signal className="w-3 h-3" />
                <Battery className="w-4 h-4" />
              </div>
            )}
          </div>

          {/* Main App Content */}
          <div className="flex-1 overflow-hidden relative bg-neutral-50">
            {children}
          </div>
          
          {/* Home Indicator */}
          {platform === "ios" && (
            <div className="absolute bottom-1 w-full flex justify-center z-50 pointer-events-none">
              <div className="w-1/3 h-1 bg-foreground/20 rounded-full"></div>
            </div>
          )}
        </div>
      </div>
      
      {/* External Demo Controls */}
      <DemoPanel />
    </div>
  );
}
