import { useDemo } from "@/contexts/DemoContext";
import { Settings, Smartphone } from "lucide-react";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function DemoPanel() {
  const { 
    platform, setPlatform, 
    authState, setAuthState, 
    hasUpcomingMove, setHasUpcomingMove,
    hasInvoices, setHasInvoices,
    resetToDefaults
  } = useDemo();
  
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <Button 
        variant="outline" 
        size="icon" 
        className="fixed bottom-4 right-4 z-50 rounded-full shadow-lg border-primary text-primary"
        onClick={() => setIsOpen(true)}
      >
        <Settings className="h-5 w-5" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-72 bg-card border shadow-xl rounded-lg p-4 animate-in slide-in-from-bottom-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-sm flex items-center gap-2">
          <Settings className="h-4 w-4" /> Demo Settings
        </h3>
        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" onClick={() => setIsOpen(false)}>
          Close
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="platform-toggle" className="text-xs">Platform (iOS/Android)</Label>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground">iOS</span>
            <Switch 
              id="platform-toggle" 
              checked={platform === "android"}
              onCheckedChange={(c) => setPlatform(c ? "android" : "ios")}
            />
            <span className="text-[10px] text-muted-foreground">And</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="auth-toggle" className="text-xs">Logged In</Label>
          <Switch 
            id="auth-toggle" 
            checked={authState === "logged-in"}
            onCheckedChange={(c) => setAuthState(c ? "logged-in" : "guest")}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="move-toggle" className="text-xs">Has Upcoming Move</Label>
          <Switch 
            id="move-toggle" 
            checked={hasUpcomingMove}
            onCheckedChange={setHasUpcomingMove}
            disabled={authState === "guest"}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="invoice-toggle" className="text-xs">Has Invoices</Label>
          <Switch 
            id="invoice-toggle" 
            checked={hasInvoices}
            onCheckedChange={setHasInvoices}
            disabled={authState === "guest"}
          />
        </div>

        <Button variant="outline" size="sm" className="w-full text-xs mt-2" onClick={resetToDefaults}>
          Reset Defaults
        </Button>
      </div>
    </div>
  );
}
