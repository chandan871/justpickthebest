import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { Cookie } from "lucide-react";

const CookieConsent = () => {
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
            <Link to="/cookies" className="text-primary hover:underline" onClick={() => setShowConsent(false)}>
              Cookie Policy
            </Link>
            .
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" asChild className="w-full sm:w-auto">
            <Link to="/cookies" onClick={() => setShowConsent(false)}>
              Manage Preferences
            </Link>
          </Button>
          <Button onClick={handleAccept} className="w-full sm:w-auto">
            Accept All
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CookieConsent;
