import ReactGA from "react-ga4";

const GA_MEASUREMENT_ID = "G-FH5RFEECJT"; // JustPickTheBest Web Stream ID

let isInitialized = false;

export const initializeGA = () => {
    if (isInitialized) return;

    const isdev = import.meta.env.MODE === 'development';
    if (isdev) {
        console.log("GA Initialize called (Skipping in Dev)");
        isInitialized = true;
        return;
    }

    ReactGA.initialize(GA_MEASUREMENT_ID);
    isInitialized = true;
};

export const trackPageView = (path: string) => {
    const isdev = import.meta.env.MODE === 'development';
    if (isdev) {
        console.log(`GA Page View: ${path} `);
        return;
    }

    ReactGA.send({ hitType: "pageview", page: path });
};

export const trackEvent = (category: string, action: string, label?: string) => {
    const isdev = import.meta.env.MODE === 'development';
    if (isdev) {
        console.log(`GA Event: ${category} - ${action} ${label ? `- ${label}` : ''} `);
        return;
    }

    ReactGA.event({
        category,
        action,
        label,
    });
};

export const trackCategoryClick = (categoryName: string) => {
    trackEvent("Category", "Click", categoryName);
};
