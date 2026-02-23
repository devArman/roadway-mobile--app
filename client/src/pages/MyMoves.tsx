import { PageTransition } from "@/components/layout/PageTransition";
import { TopNav } from "@/components/layout/TopNav";
import { BottomTabs } from "@/components/layout/BottomTabs";
import { useDemo } from "@/contexts/DemoContext";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, ChevronRight, FileText, XCircle, MoreHorizontal } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function MyMoves() {
  const { authState, hasUpcomingMove } = useDemo();
  const [_, setLocation] = useLocation();

  if (authState === "guest") {
    return (
      <PageTransition className="bg-neutral-50 h-full flex flex-col">
        <TopNav title="My Moves" />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center text-neutral-400">
            <MapPin className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold">Log in to view your moves</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Access your upcoming and past moves, manage details, and track your truck.
          </p>
          <Button className="w-full" onClick={() => setLocation("/login")}>Log In</Button>
        </div>
        <BottomTabs />
      </PageTransition>
    );
  }

  if (!hasUpcomingMove) {
    return (
      <PageTransition className="bg-neutral-50 h-full flex flex-col">
        <TopNav title="My Moves" />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center text-neutral-400">
            <Calendar className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold">No Upcoming Moves</h2>
          <p className="text-muted-foreground text-sm mb-4">
            You don't have any scheduled moves at the moment. Let's get you moving!
          </p>
          <Button className="w-full" onClick={() => setLocation("/book")}>Get a Quote</Button>
        </div>
        <BottomTabs />
      </PageTransition>
    );
  }

  return (
    <PageTransition className="bg-neutral-50 h-full flex flex-col">
      <TopNav title="My Moves" />
      
      <div className="flex-1 overflow-y-auto pb-4">
        {/* Upcoming Move Header */}
        <div className="bg-primary text-primary-foreground p-6 pt-8 pb-10 shadow-md">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-primary-foreground/80 text-xs font-semibold tracking-wider uppercase mb-1">Upcoming Move</p>
              <h2 className="text-2xl font-bold">Oct 15, 2026</h2>
            </div>
            <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
              Confirmed
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 w-2 h-2 rounded-full bg-white"></div>
              <div>
                <p className="text-xs text-primary-foreground/70 font-medium">FROM</p>
                <p className="font-semibold">123 Broadway, Apt 4B</p>
                <p className="text-sm opacity-90">New York, NY 10001</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="mt-1 w-2 h-2 rounded-full bg-black"></div>
              <div>
                <p className="text-xs text-primary-foreground/70 font-medium">TO</p>
                <p className="font-semibold">456 Park Ave, Floor 12</p>
                <p className="text-sm opacity-90">New York, NY 10022</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons Container (overlapping) */}
        <div className="px-4 -mt-6">
          <div className="bg-white rounded-xl shadow-lg border border-neutral-100 p-4 flex gap-4">
            <button className="flex-1 flex flex-col items-center justify-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-primary">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-center">Track<br/>Truck</span>
            </button>
            
            <div className="w-px bg-neutral-100" />
            
            <button className="flex-1 flex flex-col items-center justify-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-primary">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-center">View<br/>Estimate</span>
            </button>
            
            <div className="w-px bg-neutral-100" />
            
            <button className="flex-1 flex flex-col items-center justify-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-primary">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-center">Add<br/>Services</span>
            </button>
          </div>
        </div>

        {/* Management List */}
        <div className="px-4 mt-6 space-y-4">
          <h3 className="font-bold text-lg">Manage Move</h3>
          
          <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
            <div className="flex items-center justify-between p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer">
              <div className="font-medium">Request COI (Insurance)</div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </div>
            
            <div className="flex items-center justify-between p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer">
              <div className="font-medium">Reschedule Move</div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </div>
            
            <div className="flex items-center justify-between p-4 hover:bg-red-50 active:bg-red-100 transition-colors cursor-pointer text-red-600">
              <div className="font-medium flex items-center gap-2">
                Cancel Move
              </div>
              <ChevronRight className="w-5 h-5 text-red-300" />
            </div>
          </div>
        </div>

      </div>
      
      <BottomTabs />
    </PageTransition>
  );
}
