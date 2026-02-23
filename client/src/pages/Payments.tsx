import { PageTransition } from "@/components/layout/PageTransition";
import { TopNav } from "@/components/layout/TopNav";
import { BottomTabs } from "@/components/layout/BottomTabs";
import { useDemo } from "@/contexts/DemoContext";
import { Button } from "@/components/ui/button";
import { CreditCard, FileText, Download, ChevronRight, Lock } from "lucide-react";
import { useLocation } from "wouter";

export default function Payments() {
  const { authState, hasInvoices } = useDemo();
  const [_, setLocation] = useLocation();

  if (authState === "guest") {
    return (
      <PageTransition className="bg-neutral-50 h-full flex flex-col">
        <TopNav title="Payments" />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center text-neutral-400">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold">Secure Payments</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Log in to securely view your invoices and manage payment methods.
          </p>
          <Button className="w-full" onClick={() => setLocation("/login")}>Log In</Button>
        </div>
        <BottomTabs />
      </PageTransition>
    );
  }

  return (
    <PageTransition className="bg-neutral-50 h-full flex flex-col">
      <TopNav title="Payments" />
      
      <div className="flex-1 overflow-y-auto pb-4">
        
        {/* Balance Card */}
        <div className="px-4 pt-6 pb-2">
          <div className="bg-black text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
              <CreditCard className="w-48 h-48" />
            </div>
            
            <p className="text-neutral-400 text-sm font-medium mb-1">Current Balance</p>
            <h2 className="text-4xl font-bold mb-6">${hasInvoices ? "1,250.00" : "0.00"}</h2>
            
            <Button className="w-full bg-brand-gradient hover:opacity-90 text-white font-bold h-12 border-0" disabled={!hasInvoices}>
              Make a Payment
            </Button>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="px-4 py-4 space-y-3">
          <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider pl-1">Payment Methods</h3>
          
          <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-6 bg-blue-100 rounded flex items-center justify-center text-blue-800 text-xs font-bold italic">
                VISA
              </div>
              <div>
                <p className="font-medium text-sm">•••• 4242</p>
                <p className="text-xs text-muted-foreground">Expires 12/28</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-primary text-xs h-8">Edit</Button>
          </div>
          
          <Button variant="outline" className="w-full bg-transparent border-dashed border-2 text-muted-foreground hover:text-foreground">
            + Add New Payment Method
          </Button>
        </div>

        {/* Invoice History */}
        <div className="px-4 py-4 space-y-3">
          <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider pl-1">Invoices & Receipts</h3>
          
          {!hasInvoices ? (
            <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-8 text-center text-muted-foreground text-sm">
              No invoices yet.
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
              
              <div className="flex flex-col p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer group">
                <div className="flex justify-between items-center mb-2">
                  <div className="font-semibold flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Invoice #INV-2026-101
                  </div>
                  <span className="font-bold text-red-600">$1,250.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Due: Oct 14, 2026</span>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded font-semibold">Unpaid</span>
                </div>
              </div>

              <div className="flex flex-col p-4 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer group opacity-70">
                <div className="flex justify-between items-center mb-2">
                  <div className="font-semibold flex items-center gap-2">
                    <FileText className="w-4 h-4 text-neutral-400" />
                    Deposit #INV-2026-050
                  </div>
                  <span className="font-bold">$250.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Paid: Sep 15, 2026</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded font-semibold">Paid</span>
                    <Download className="w-4 h-4 text-neutral-400" />
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
      
      <BottomTabs />
    </PageTransition>
  );
}
