// Color key for the truck view. Shown in the toolbar, top right.
export default function TruckLegend() {
  return (
    <div className="cv-legend">
      <span><i className="cv-legend-loaded" /> Yes flag</span>
      <span><i className="cv-legend-empty" /> No flag</span>
      <span><i className="cv-legend-filled" /> Value</span>
      <span><i className="cv-legend-open" /> Open bay</span>
    </div>
  );
}
