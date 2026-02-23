import { PageTransition } from "@/components/layout/PageTransition";
import { TopNav } from "@/components/layout/TopNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Monitor, Smartphone, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { useDemo } from "@/contexts/DemoContext";

type LoginMethod = "select" | "computer" | "otp" | "password" | "success";

export default function Login() {
  const [method, setMethod] = useState<LoginMethod>("select");
  const [_, setLocation] = useLocation();
  const { setAuthState } = useDemo();

  const handleSuccess = () => {
    setMethod("success");
    setAuthState("logged-in");
    setTimeout(() => {
      setLocation("/");
    }, 1500);
  };

  if (method === "success") {
    return (
      <PageTransition className="bg-white h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
        <p className="text-muted-foreground text-sm">
          You have successfully logged in.
        </p>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="bg-neutral-50 h-full flex flex-col">
      <TopNav 
        title={method === "select" ? "Log In" : "Back"} 
        showBack 
        onBack={method !== "select" ? () => setMethod("select") : undefined} 
        backTo="/" 
      />
      
      <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-center">
        
        <div className="mb-10 text-center flex flex-col items-center">
          <div className="font-extrabold text-3xl tracking-tight flex items-center justify-center mb-6">
            <span className="text-primary">ROADWAY</span>
            <span className="text-[#FA008A] ml-2">MOVING</span>
          </div>
          <h1 className="text-2xl font-bold">Sign In</h1>
          <p className="text-muted-foreground text-sm mt-1">Access your Roadway Moving account</p>
        </div>

        {method === "select" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            
            <Button 
              variant="outline" 
              className="w-full h-16 justify-between px-6 border-neutral-200 hover:border-primary hover:bg-primary/5 transition-all"
              onClick={() => setMethod("computer")}
            >
              <div className="flex items-center gap-4">
                <Monitor className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="font-bold text-sm">Login using computer</div>
                  <div className="text-xs text-muted-foreground font-normal">Quick scan via desktop</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400" />
            </Button>

            <Button 
              variant="outline" 
              className="w-full h-16 justify-between px-6 border-neutral-200 hover:border-primary hover:bg-primary/5 transition-all"
              onClick={() => setMethod("otp")}
            >
              <div className="flex items-center gap-4">
                <Smartphone className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="font-bold text-sm">Phone Number</div>
                  <div className="text-xs text-muted-foreground font-normal">Receive an OTP code</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400" />
            </Button>

            <Button 
              variant="outline" 
              className="w-full h-16 justify-between px-6 border-neutral-200 hover:border-primary hover:bg-primary/5 transition-all"
              onClick={() => setMethod("password")}
            >
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="font-bold text-sm">Email & Password</div>
                  <div className="text-xs text-muted-foreground font-normal">Classic sign in</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400" />
            </Button>
            
          </div>
        )}

        {method === "computer" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm text-center">
              <h3 className="font-bold mb-4 text-lg">Scan to Login</h3>
              <div className="w-48 h-48 bg-neutral-100 border-2 border-dashed border-neutral-300 mx-auto flex items-center justify-center mb-6 rounded-xl">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest">[ QR CODE ]</span>
              </div>
              <div className="text-sm text-left space-y-3">
                <p className="flex items-start gap-2">
                  <span className="bg-black text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">1</span>
                  <span>Go to <strong>roadwaymoving.com</strong> on your computer</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="bg-black text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">2</span>
                  <span>Click "Sign In" and select "Link Mobile App"</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="bg-black text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">3</span>
                  <span>Scan this code with your phone camera</span>
                </p>
              </div>
            </div>
            <Button className="w-full h-12 font-bold" onClick={handleSuccess}>
              I've logged in via computer
            </Button>
          </div>
        )}

        {method === "otp" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input type="tel" placeholder="(555) 000-0000" className="h-12 text-lg px-4" />
              </div>
              <Button className="w-full h-12 font-bold" onClick={handleSuccess}>
                Send Code
              </Button>
            </div>
            <p className="text-center text-xs text-muted-foreground">
              By continuing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        )}

        {method === "password" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="you@example.com" className="h-12 px-4" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>Password</Label>
                  <a href="#" className="text-xs text-primary font-medium">Forgot?</a>
                </div>
                <Input type="password" placeholder="••••••••" className="h-12 px-4" />
              </div>
              <Button className="w-full h-12 font-bold mt-2" onClick={handleSuccess}>
                Sign In
              </Button>
            </div>
          </div>
        )}

      </div>
      
    </PageTransition>
  );
}
