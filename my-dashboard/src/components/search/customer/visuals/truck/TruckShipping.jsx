// Shipping tab: the shipping fields drawn as cargo bays in a truck.
import TruckCab from "./TruckCab";
import TruckSlot from "./TruckSlot";

const TRUCK_COLUMNS = 3;

export default function TruckShipping({ groups, customer }) {
  const slots = groups.flatMap((group) => group.fields.map((field) => ({ field })));
  const rows = Math.max(2, Math.ceil(slots.length / TRUCK_COLUMNS));
  const totalBays = rows * TRUCK_COLUMNS;
  const activeFlags = slots.filter(
    ({ field }) => field.format === "yesno" && customer[field.key],
  ).length;

  return (
    <div className="cv-truck-wrap">
      <div className="cv-truck-summary">
        <span className="cv-summary-pill">{slots.length} fields</span>
        <span className="cv-summary-pill cv-summary-green">{activeFlags} flags on</span>
        <span className="cv-summary-pill cv-summary-amber">
          {slots.length - activeFlags} not active
        </span>
      </div>

      <div className="cv-truck">
        <div className="cv-wheels" aria-hidden="true">
          <span className="cv-wheel cv-wheel-1" />
          <span className="cv-wheel cv-wheel-2" />
          <span className="cv-wheel cv-wheel-3" />
          <span className="cv-wheel cv-wheel-4" />
        </div>
        <div className="cv-cab-wrap">
          <TruckCab />
        </div>
        <div className="cv-trailer">
          <div
            className="cv-trailer-grid"
            style={{ gridTemplateColumns: `repeat(${TRUCK_COLUMNS}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: totalBays }, (_, index) => {
              const slot = slots[index];
              return slot ? (
                <TruckSlot
                  key={slot.field.key}
                  field={slot.field}
                  value={customer[slot.field.key]}
                />
              ) : (
                <div className="cv-slot cv-slot-open" key={`open-${index}`}>
                  <span className="cv-open-plus">+</span>
                  <span className="cv-open-text">Open bay</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
