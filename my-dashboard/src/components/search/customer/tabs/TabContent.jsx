// Renders the groups for one tab. Every column is shown as a tile in its section,
// except shipping, which uses the truck view.
import SectionCard from "../visuals/SectionCard";
import TruckShipping from "../visuals/truck/TruckShipping";

export default function TabContent({ tab, groups, customer }) {
  if (tab === "shipping") {
    return <TruckShipping groups={groups} customer={customer} />;
  }

  return (
    <div className="cv-tab">
      <div className="cv-grid">
        {groups.map((group) => (
          <SectionCard
            key={group.title}
            title={group.title}
            fields={group.fields}
            customer={customer}
          />
        ))}
      </div>
    </div>
  );
}
