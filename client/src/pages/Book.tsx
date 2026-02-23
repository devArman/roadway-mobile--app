import { PageTransition } from "@/components/layout/PageTransition";
import { TopNav } from "@/components/layout/TopNav";
import { BottomTabs } from "@/components/layout/BottomTabs";
import { useDemo } from "@/contexts/DemoContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { CheckCircle2, MapPin, Calendar, Package } from "lucide-react";
import { useLocation } from "wouter";

export default function Book() {
  const [step, setStep] = useState(1);
  const [_, setLocation] = useLocation();
  const { authState, setHasUpcomingMove } = useDemo();
  
  const isLoggedIn = authState === "logged-in";

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = () => {
    setHasUpcomingMove(true);
    setStep(5); // Success step
  };

  if (step === 5) {
    return (
      <PageTransition className="bg-white h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Quote Requested!</h2>
        <p className="text-muted-foreground text-sm mb-8">
          We've received your request. Our moving specialists will contact you shortly with your estimate.
        </p>
        <Button className="w-full" onClick={() => setLocation("/moves")}>
          View My Moves
        </Button>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="bg-neutral-50 h-full flex flex-col">
      <TopNav 
        title="Get a Quote" 
        showBack={step > 1} 
        backTo="" 
        rightAction={<span className="text-xs text-muted-foreground">Step {step} of 4</span>} 
      />
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Progress bar */}
        <div className="flex gap-1 mb-2">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-primary" : "bg-neutral-200"}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-xl font-bold">Where are you moving?</h2>
            
            <div className="space-y-4 bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground font-semibold">MOVING FROM</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-primary" />
                  <Input className="pl-10 h-12 bg-neutral-50" placeholder="Zip code or City" />
                </div>
              </div>
              
              <div className="h-px bg-neutral-100 w-full" />
              
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground font-semibold">MOVING TO</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-primary" />
                  <Input className="pl-10 h-12 bg-neutral-50" placeholder="Zip code or City" />
                </div>
              </div>
            </div>

            <Button className="w-full h-12 font-bold" onClick={handleNext}>
              Continue
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-xl font-bold">When are you moving?</h2>
            
            <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm space-y-4">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground font-semibold">TARGET DATE</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-primary" />
                  <Input type="date" className="pl-10 h-12 bg-neutral-50" />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 h-12 font-bold" onClick={handleBack}>
                Back
              </Button>
              <Button className="flex-[2] h-12 font-bold" onClick={handleNext}>
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-xl font-bold">What are we moving?</h2>
            
            <div className="grid gap-3">
              {['Studio', '1 Bedroom', '2 Bedrooms', '3+ Bedrooms', 'Office'].map((size) => (
                <label key={size} className="flex items-center justify-between p-4 bg-white border border-neutral-200 rounded-xl cursor-pointer hover:border-primary transition-colors">
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-neutral-400" />
                    <span className="font-medium">{size}</span>
                  </div>
                  <input type="radio" name="size" className="w-4 h-4 text-primary" />
                </label>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1 h-12 font-bold" onClick={handleBack}>
                Back
              </Button>
              <Button className="flex-[2] h-12 font-bold" onClick={handleNext}>
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-xl font-bold">Your Details</h2>
            
            <div className="space-y-3 bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">
              {!isLoggedIn && (
                <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-sm mb-2 flex justify-between items-center">
                  <span>Have an account?</span>
                  <Button variant="link" className="h-auto p-0 text-blue-800 font-bold" onClick={() => setLocation("/login")}>
                    Log In
                  </Button>
                </div>
              )}
              
              <div className="space-y-1">
                <Label>Full Name</Label>
                <Input className="h-12 bg-neutral-50" defaultValue={isLoggedIn ? "John Doe" : ""} />
              </div>
              <div className="space-y-1">
                <Label>Email</Label>
                <Input type="email" className="h-12 bg-neutral-50" defaultValue={isLoggedIn ? "john@example.com" : ""} />
              </div>
              <div className="space-y-1">
                <Label>Phone</Label>
                <Input type="tel" className="h-12 bg-neutral-50" defaultValue={isLoggedIn ? "(555) 123-4567" : ""} />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1 h-12 font-bold" onClick={handleBack}>
                Back
              </Button>
              <Button className="flex-[2] h-12 font-bold" onClick={handleSubmit}>
                Submit Request
              </Button>
            </div>
          </div>
        )}

      </div>
      
      <BottomTabs />
    </PageTransition>
  );
}
