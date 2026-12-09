import radiusWatermark from "../../assets/RADIUS_Watermark.png";

export default function RadiusWatermark() {
  return (
    <div
      className="pointer-events-none relative -mt-20 h-[420px] overflow-visible"
      aria-hidden="true"
    >
      <img
        src={radiusWatermark}
        alt=""
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] object-contain opacity-50"
      />
    </div>
  );
}
