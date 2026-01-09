import { useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 768px)";

export function useIsMobile() {
    const isMobile = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );

    return isMobile;
}

function getSnapshot() {
    return window.matchMedia(MOBILE_QUERY).matches;
}

function subscribe(callback: () => void) {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
}

function getServerSnapshot() {
    return false; // Default to desktop on server to avoid hydration mismatch if SSR (though this is SPA)
}
