import { Link, useLocation } from "wouter";
import { Compass, BookOpen, Truck, CreditCard, Menu } from "lucide-react";
import { useDemo } from "@/contexts/DemoContext";

export function BottomTabs() {
  const [location] = useLocation();
  const { platform } = useDemo();

  const tabs = [
    { name: "Explore", icon: Compass, path: "/explore" },
    { name: "Book", icon: BookOpen, path: "/book" },
    { name: "My Moves", icon: Truck, path: "/moves" },
    { name: "Payments", icon: CreditCard, path: "/payments" },
    { name: "More", icon: Menu, path: "/more" },
  ];

  return (
    <div className={`bg-background border-t border-border flex justify-around items-center px-2 z-40 relative shadow-[0_-4px_12px_rgba(0,0,0,0.05)] ${platform === "ios" ? "pb-6 pt-3" : "py-3"}`}>
      {tabs.map((tab) => {
        const isActive = location.startsWith(tab.path) || (location === "/" && tab.path === "/explore");
        const Icon = tab.icon;
        
        return (
          <Link key={tab.name} href={tab.path}>
            <a className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors duration-200 ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              <div className={`p-1 rounded-full ${isActive ? "bg-primary/10" : "bg-transparent"}`}>
                <Icon className={`w-5 h-5 ${isActive ? "fill-primary/20" : ""}`} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>
                {tab.name}
              </span>
            </a>
          </Link>
        );
      })}
    </div>
  );
}
