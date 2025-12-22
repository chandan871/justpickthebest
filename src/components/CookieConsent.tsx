import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link, useLocation } from "react-router-dom";
import { Cookie } from "lucide-react";
import { initializeGA, trackPageView } from "@/utils/analytics";

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const cookieAccepted = localStorage.getItem("cookieAccepted");
    if (!cookieAccepted) {
      // Small delay to ensure hydration/layout is complete
      const timer = setTimeout(() => {
        setShowConsent(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      // Determine if we need to init here for returning users who already accepted?
      // Actually, App-wide tracker will handle returning users. 
      // This component is mostly for the banner.
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieAccepted", "true");
    setShowConsent(false);

    // Initialize GA (safe to call multiple times) and track current page
    initializeGA();
    trackPageView(location.pathname + location.search);
  };

  return (
    <Dialog open={showConsent} onOpenChange={setShowConsent}>
      <DialogContent className="max-w-sm md:max-w-2xl max-h-[80vh] overflow-y-hidden !left-[40%] md:!left-[50%]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl sm:text-2xl text-left">
            <Cookie className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
            We use cookies to improve your experience 🍪
          </DialogTitle>
          <DialogDescription className="text-sm sm:text-base leading-relaxed pt-4 text-left">
            We use cookies and similar technologies to enhance your browsing experience, analyze traffic, and track affiliate links. By clicking "Accept All", you consent to the use of cookies in accordance with our{" "}
            <Link to="/cookies" className="text-primary hover:underline font-medium" onClick={() => setShowConsent(false)}>
              Cookie Policy
            </Link>
            .
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 mt-4">
          <Button variant="outline" asChild className="w-full sm:w-auto mt-2 sm:mt-0">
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
