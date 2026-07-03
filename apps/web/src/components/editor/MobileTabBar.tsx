import React from "react";
import {
  Film,
  Monitor,
  SlidersHorizontal,
  List,
} from "lucide-react";
import { useUIStore, type MobileTab } from "../../stores/ui-store";
import { t, type TranslationKey } from "../../utils/translations";

const TABS: { id: MobileTab; icon: React.ReactNode; labelKey: TranslationKey }[] = [
  { id: "media", icon: <Film size={18} />, labelKey: "editor.mobile.media" },
  { id: "preview", icon: <Monitor size={18} />, labelKey: "editor.mobile.preview" },
  { id: "inspector", icon: <SlidersHorizontal size={18} />, labelKey: "editor.mobile.inspector" },
  { id: "timeline", icon: <List size={18} />, labelKey: "editor.mobile.timeline" },
];

export const MobileTabBar: React.FC = () => {
  const mobileTab = useUIStore((s) => s.mobileTab);
  const setMobileTab = useUIStore((s) => s.setMobileTab);
  const language = useUIStore((s) => s.language);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg-1 border-t border-border flex items-center justify-around safe-area-bottom">
      {TABS.map((tab) => {
        const active = mobileTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setMobileTab(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 min-w-0 transition-colors ${
              active
                ? "text-accent"
                : "text-fg-muted hover:text-fg-2"
            }`}
          >
            {tab.icon}
            <span className="text-[10px] font-medium leading-tight">
              {t(tab.labelKey, language)}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
