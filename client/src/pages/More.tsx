import { PageTransition } from "@/components/layout/PageTransition";
import { TopNav } from "@/components/layout/TopNav";
import { BottomTabs } from "@/components/layout/BottomTabs";
import { useDemo } from "@/contexts/DemoContext";
import { Button } from "@/components/ui/button";
import { 
  MessageSquare, 
  HelpCircle, 
  Phone, 
  ShieldAlert, 
  Star, 
  Settings,
  ChevronRight,
  LogOut,
  User
} from "lucide-react";
import { Link, useLocation } from "wouter";

export default function More() {
  const { authState, setAuthState } = useDemo();
  const [_, setLocation] = useLocation();
  const isLoggedIn = authState === "logged-in";

  const handleLogout = () => {
    setAuthState("guest");
    setLocation("/");
  };

  const menuSections = [
    {
      title: "Support & Help",
      items: [
        { icon: MessageSquare, label: "Chat with Support", path: "/chat" },
        { icon: HelpCircle, label: "FAQ", path: "/faq" },
        { icon: Phone, label: "Contact Branch", path: "/contact" },
      ]
    },
    {
      title: "Feedback & Claims",
      items: [
        { icon: Star, label: "Submit a Review", path: "/review" },
        { icon: ShieldAlert, label: "File a Claim", path: "/claim" },
      ]
    }
  ];

  return (
    <PageTransition className="bg-neutral-50 h-full flex flex-col">
      <TopNav title="More" />
      
      <div className="flex-1 overflow-y-auto pb-4">
        
        {/* Profile Summary */}
        <div className="bg-white p-6 border-b border-neutral-100 mb-6 flex items-center gap-4">
          <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center text-neutral-400 border-2 border-neutral-200">
            <User className="w-8 h-8" />
          </div>
          <div className="flex-1">
            {isLoggedIn ? (
              <>
                <h2 className="text-xl font-bold">John Doe</h2>
                <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                <Button variant="link" className="h-auto p-0 text-primary text-xs mt-1">Edit Profile</Button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold">Welcome</h2>
                <p className="text-sm text-muted-foreground">Log in to manage your moves.</p>
                <Button className="mt-2 h-8 text-xs" onClick={() => setLocation("/login")}>Log In</Button>
              </>
            )}
          </div>
        </div>

        {/* Menu Sections */}
        <div className="px-4 space-y-6">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="font-bold text-xs text-muted-foreground uppercase tracking-wider pl-2">{section.title}</h3>
              <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
                {section.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  return (
                    <div key={itemIdx} className="flex items-center justify-between p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-neutral-500" />
                        <span className="font-medium text-sm">{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-300" />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Account Settings */}
          {isLoggedIn && (
            <div className="space-y-2">
              <h3 className="font-bold text-xs text-muted-foreground uppercase tracking-wider pl-2">Account</h3>
              <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
                <div className="flex items-center justify-between p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Settings className="w-5 h-5 text-neutral-500" />
                    <span className="font-medium text-sm">Settings</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-300" />
                </div>
                <div 
                  className="flex items-center justify-between p-4 hover:bg-red-50 active:bg-red-100 transition-colors cursor-pointer text-red-600"
                  onClick={handleLogout}
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium text-sm">Log Out</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Branding Footer */}
        <div className="mt-8 text-center pb-8 opacity-50">
          <p className="text-xs font-bold uppercase tracking-widest">Roadway Moving</p>
          <p className="text-[10px]">App Version 1.0.0</p>
        </div>

      </div>
      
      <BottomTabs />
    </PageTransition>
  );
}
