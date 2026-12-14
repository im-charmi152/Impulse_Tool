// Renders the groups for one tab, using the visual that fits that tab.
import AgingBars from "../visuals/AgingBars";
import ChipCloud from "../visuals/ChipCloud";
import CreditMeter from "../visuals/CreditMeter";
import SectionCard from "../visuals/SectionCard";
import TruckShipping from "../visuals/truck/TruckShipping";

export default function TabContent({ tab, groups, customer }) {
  if (tab === "shipping") {
    return <TruckShipping groups={groups} customer={customer} />;
  }

  return (
    <div className="cv-tab">
      {tab === "credit" && <CreditMeter customer={customer} />}
      <div className="cv-grid">
        {groups.map((group) => {
          if (group.title === "Aging") {
            return (
              <SectionCard
                key={group.title}
                title={group.title}
                fields={group.fields}
                customer={customer}
                body={<AgingBars fields={group.fields} customer={customer} />}
              />
            );
          }
          if (group.title === "Sales Ops Codes") {
            return (
              <SectionCard
                key={group.title}
                title={group.title}
                fields={group.fields}
                customer={customer}
                body={<ChipCloud fields={group.fields} customer={customer} />}
              />
            );
          }
          return (
            <SectionCard
              key={group.title}
              title={group.title}
              fields={group.fields}
              customer={customer}
            />
          );
        })}
      </div>
    </div>
  );
}
