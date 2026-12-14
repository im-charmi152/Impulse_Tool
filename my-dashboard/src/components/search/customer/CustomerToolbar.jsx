// Filter box, Copy All button, and (on the Shipping tab) the truck color legend.
import { Copy, Search } from "lucide-react";
import TruckLegend from "./visuals/truck/TruckLegend";

export default function CustomerToolbar({ filter, onFilterChange, onCopy, copied, showTruckLegend }) {
  return (
    <div className="cd-toolbar">
      <div className="cd-filter">
        <Search size={14} />
        <input
          type="text"
          value={filter}
          onChange={(event) => onFilterChange(event.target.value)}
          placeholder="Filter fields in this section"
          aria-label="Filter fields"
        />
      </div>
      <div className="cd-actions">
        <button type="button" className="cd-copy" onClick={onCopy}>
          <Copy size={14} />
          {copied ? "Copied" : "Copy All"}
        </button>
        {showTruckLegend && <TruckLegend />}
      </div>
    </div>
  );
}
