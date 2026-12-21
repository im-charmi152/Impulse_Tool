// Tab bar for the customer sections.
import { useEffect, useRef, useState } from "react";
import { ChevronRight, ClipboardList, Info, Link2, MapPin, Tag, Truck, TrendingUp, Wallet } from "lucide-react";
import { CUSTOMER_TABS } from "./data/customerTabs";

// Icon for each tab's `icon` key in data/customerTabs.js.
const TAB_ICONS = {
  info: Info,
  wallet: Wallet,
  tag: Tag,
  clipboard: ClipboardList,
  link: Link2,
  chart: TrendingUp,
  map: MapPin,
  truck: Truck,
};

export default function CustomerTabBar({ activeTab, onSelect, tabs = CUSTOMER_TABS }) {
  const tabsRef = useRef(null);
  const [hasMore, setHasMore] = useState(false);

  // Show the small arrow only while there are tabs hidden past the right edge.
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return undefined;
    const update = () =>
      setHasMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 2);
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollMore = () => {
    tabsRef.current?.scrollBy({ left: 160, behavior: "smooth" });
  };

  return (
    <div className="cdt-bar">
      <div
        ref={tabsRef}
        className="cdt-tabs"
        role="tablist"
        aria-label="Customer detail categories"
      >
        {tabs.map((tab) => {
          const Icon = TAB_ICONS[tab.icon];
          const selected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`cdt-tab ${selected ? "cdt-tab-active" : ""}`}
              onClick={() => onSelect(tab.id)}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>
      {hasMore && (
        <button
          type="button"
          className="cdt-more"
          aria-label="Scroll to more tabs"
          onClick={scrollMore}
        >
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}
