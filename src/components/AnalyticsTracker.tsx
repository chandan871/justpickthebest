import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { initializeGA, trackPageView } from "@/utils/analytics";

const AnalyticsTracker = () => {
    const location = useLocation();

    useEffect(() => {
        const cookieAccepted = localStorage.getItem("cookieAccepted");

        if (cookieAccepted) {
            // Safe to call repeated, it handles its own state
            initializeGA();
            trackPageView(location.pathname + location.search);
        }
    }, [location]);

    return null;
};

export default AnalyticsTracker;
