import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import { Cookie } from "lucide-react";

const PrivacyConsent = () => {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    const cookieAccepted = localStorage.getItem("cookieAccepted");
    if (!cookieAccepted) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieAccepted", "true");
    setShowConsent(false);
  };

  return (
    <Dialog open={showConsent} onOpenChange={setShowConsent}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Cookie className="h-6 w-6" />
            We use cookies to improve your experience 🍪
          </DialogTitle>
          <DialogDescription className="text-base leading-relaxed pt-4">
            We use cookies and similar technologies to enhance your browsing experience, analyze traffic, and track affiliate links. By clicking "Accept All", you consent to the use of cookies in accordance with our{" "}
            <button 
              onClick={() => {
                setShowConsent(false);
                window.location.href = '/cookies';
              }}
              className="text-primary hover:underline inline p-0 border-none bg-transparent"
            >
              Cookie Policy
            </button>
            .
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" asChild className="w-full sm:w-auto">
            <button 
              onClick={() => {
                setShowConsent(false);
                window.location.href = '/cookies';
              }}
              className="w-full"
            >
              Manage Preferences
            </button>
          </Button>
          <Button onClick={handleAccept} className="w-full sm:w-auto">
            Accept All
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PrivacyConsent;