import { Boxes, Sparkles } from "lucide-react";
import RadiusWatermark from "./RadiusWatermark";

export default function ModulePlaceholderPage({ title, description }) {
  return (
    <div className="p-4 md:p-5 max-w-[1400px] mx-auto relative">
      <section className="dashboard-search-area">
        <div className="search-decoration search-decoration-left">
          <span className="search-decoration-line line-1" />
          <span className="search-decoration-dot dot-1" />
          <span className="search-decoration-dot dot-2" />
        </div>
        <div className="search-decoration search-decoration-right">
          <span className="search-decoration-line line-2" />
          <span className="search-decoration-dot dot-3" />
          <span className="search-decoration-dot dot-4" />
        </div>
        <div className="search-glow search-glow-left" />
        <div className="search-glow search-glow-right" />

        <div className="dashboard-search-card">
          <div className="dashboard-search-title">
            <div className="dashboard-search-icon"><Sparkles size={17} /></div>
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#D6E4F7] bg-[#F8FBFF] p-4 text-sm text-[#475569]">
            <Boxes size={18} className="mt-0.5 shrink-0 text-[#0F6CBD]" />
            <p className="m-0">This module is reserved for future implementation. No backend service or sample data is connected.</p>
          </div>
        </div>
      </section>
      <RadiusWatermark />
    </div>
  );
}
