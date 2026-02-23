import { PageTransition } from "@/components/layout/PageTransition";
import { TopNav } from "@/components/layout/TopNav";
import { BottomTabs } from "@/components/layout/BottomTabs";
import { useDemo } from "@/contexts/DemoContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ChevronRight, 
  MapPin, 
  Calendar, 
  Gift, 
  Bookmark, 
  ArrowRight,
  ShieldCheck,
  Star
} from "lucide-react";
import { Link } from "wouter";

export default function Explore() {
  const { authState } = useDemo();
  const isLoggedIn = authState === "logged-in";

  return (
    <PageTransition className="bg-neutral-50 h-full flex flex-col">
      <TopNav title="Explore" />
      
      <div className="flex-1 overflow-y-auto pb-4">
        {/* Hero Section */}
        <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
            <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">Move with Confidence</h1>
          <p className="text-primary-foreground/80 mb-6 text-sm">
            Experience the easiest way to move in NYC and beyond.
          </p>
          <Link href="/book">
            <Button className="w-full bg-white text-primary hover:bg-neutral-100 font-bold shadow-sm" size="lg">
              Request a Quote
            </Button>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="px-4 py-6 space-y-4">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider pl-1">Quick Links</h2>
          
          <div className="grid grid-cols-2 gap-3">
            <Link href="/book">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer border-transparent shadow-sm">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold">Start Quote</span>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/promotions">
              <Card className="hover:border-primary/50 transition-colors cursor-pointer border-transparent shadow-sm">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
                    <Gift className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold">Promotions</span>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* Action List */}
        <div className="px-4 pb-6 space-y-3">
          <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
            
            {isLoggedIn && (
              <Link href="/saved-estimates">
                <div className="flex items-center p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 mr-3">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">Saved Estimates</div>
                    <div className="text-xs text-muted-foreground">Pick up where you left off</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neutral-400" />
                </div>
              </Link>
            )}

            <Link href="/refer">
              <div className="flex items-center p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 mr-3">
                  <Star className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm">Refer a Friend</div>
                  <div className="text-xs text-muted-foreground">Get rewarded for sharing</div>
                </div>
                <ChevronRight className="w-5 h-5 text-neutral-400" />
              </div>
            </Link>

          </div>
        </div>
        
        {/* Why Roadway */}
        <div className="px-4 pb-6">
          <Card className="bg-neutral-900 text-white border-0 shadow-md">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="max-w-[70%]">
                <h3 className="font-bold flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-4 h-4 text-primary" /> 
                  Roadway Promise
                </h3>
                <p className="text-xs text-neutral-400">Guaranteed pricing with no hidden fees.</p>
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-neutral-800 rounded-full">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>

      </div>
      
      <BottomTabs />
    </PageTransition>
  );
}
