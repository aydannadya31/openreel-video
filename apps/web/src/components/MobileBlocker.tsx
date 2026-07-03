import { useEffect, useState } from "react";
import { Monitor, X } from "lucide-react";

export function MobileBlocker() {
  const [isMobile, setIsMobile] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const mobileKeywords =
        /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|tablet/i;
      const isMobileDevice = mobileKeywords.test(userAgent);
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isMobileDevice || isSmallScreen);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Show nothing on desktop, or if the banner was dismissed
  if (!isMobile || dismissed) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] bg-background-secondary/95 backdrop-blur-sm border-b border-border shadow-lg">
      <div className="flex items-center justify-between gap-3 px-4 py-3 max-w-screen-xl mx-auto">
        <div className="flex items-center gap-3 min-w-0">
          <div className="shrink-0 bg-primary/10 rounded-lg p-2">
            <Monitor className="w-5 h-5 text-primary" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-text-primary">
              OpenReel is optimized for desktop
            </p>
            <p className="text-xs text-text-muted truncate">
              Some features may be limited on mobile devices.
            </p>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="shrink-0 p-1.5 rounded-lg hover:bg-background-tertiary text-text-muted hover:text-text-primary transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
