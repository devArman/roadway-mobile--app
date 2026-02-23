import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { DemoProvider } from "@/contexts/DemoContext";
import { MobileFrame } from "@/components/layout/MobileFrame";

import Explore from "@/pages/Explore";
import Book from "@/pages/Book";
import MyMoves from "@/pages/MyMoves";
import Payments from "@/pages/Payments";
import More from "@/pages/More";
import Login from "@/pages/Login";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Explore}/>
      <Route path="/explore" component={Explore}/>
      <Route path="/book" component={Book}/>
      <Route path="/moves" component={MyMoves}/>
      <Route path="/payments" component={Payments}/>
      <Route path="/more" component={More}/>
      <Route path="/login" component={Login}/>
      
      {/* Fallback to explore for subroutes just for demo purposes */}
      <Route path="/promotions" component={Explore}/>
      <Route path="/refer" component={Explore}/>
      <Route path="/saved-estimates" component={Explore}/>
      <Route path="/chat" component={More}/>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <DemoProvider>
          <MobileFrame>
            <Toaster />
            <Router />
          </MobileFrame>
        </DemoProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
