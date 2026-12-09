import { useEffect, useState } from "react";
import { ChevronRight, ChevronLeft, ChevronDown, ShieldCheck, UserRound } from "lucide-react";
import { NAV_ITEMS } from "../../data/navigation";
import { readSession, usePendingApprovalCount } from "../../auth/accessSession";

function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  activeId = "customer-po",
  onNavigate = () => {},
}) {
  const [openGroups, setOpenGroups] = useState(() => ({
    "search-order": ["sales-order", "customer-po", "purchase-order", "by-customer"].includes(activeId),
    "master-data": ["customer", "vendor", "inventory"].includes(activeId),
  }));

  useEffect(() => {
    if (["sales-order", "customer-po", "purchase-order", "by-customer"].includes(activeId)) {
      setOpenGroups((groups) => ({ ...groups, "search-order": true }));
    }
    if (["customer", "vendor", "inventory"].includes(activeId)) {
      setOpenGroups((groups) => ({ ...groups, "master-data": true }));
    }
  }, [activeId]);

  const session = readSession();
  const pending = usePendingApprovalCount(session?.mode === "admin");
  const items = [...NAV_ITEMS];
  if (session?.mode === "admin") {
    items.push({
      id: "account",
      label: "Approvals",
      icon: ShieldCheck,
      badge: pending,
    });
  } else if (session) {
    items.push({ id: "account", label: "My access", icon: UserRound });
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={`
        fixed top-14 left-0 bottom-0 z-20 bg-white border-r border-[#D6E4F7]
        flex flex-col shadow-sm transition-all duration-300 ease-in-out
        ${collapsed ? "w-[60px]" : "w-[200px]"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <nav className="flex-1 overflow-y-auto py-2">
          {items.map(({ icon: Icon, label, id, children, badge }) => {
            const isGroup = Array.isArray(children);
            const isChildActive = isGroup && children.some((child) => child.id === activeId);
            const isActive = id === activeId || isChildActive;

            if (isGroup) {
              const isOpen = Boolean(openGroups[id]);
              const submenuId = `sidebar-${id}-submenu`;
              return (
                <div key={id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (collapsed) {
                        setCollapsed(false);
                        setOpenGroups((groups) => ({ ...groups, [id]: true }));
                        return;
                      }
                      setOpenGroups((groups) => ({ ...groups, [id]: !groups[id] }));
                    }}
                    aria-expanded={isOpen}
                    aria-controls={submenuId}
                    aria-label={collapsed ? label : undefined}
                    className={`w-full h-10 shrink-0 flex items-center ${collapsed ? "justify-start gap-0 px-0" : "justify-start gap-3 px-3"} py-2.5 text-left transition-all duration-300 ease-in-out relative group ${
                      isActive
                        ? "bg-[#EFF6FF] text-[#0F6CBD] font-semibold"
                        : "text-[#6B7280] hover:bg-[#EFF6FF] hover:text-[#111827]"
                    }`}
                  >
                    <Icon size={17} className={`h-[17px] w-[17px] shrink-0 transition-all duration-300 ease-in-out ${collapsed ? "mx-[21px]" : "mx-0"} ${isActive ? "text-[#0F6CBD]" : "text-[#6B7280]"}`} />
                    <span
                      aria-hidden={collapsed}
                      className={`text-sm flex-1 truncate whitespace-nowrap overflow-hidden transition-[max-width,opacity,transform] duration-300 ease-in-out ${collapsed ? "max-w-0 opacity-0 -translate-x-1" : "max-w-[140px] opacity-100 translate-x-0"}`}
                    >
                      {label}
                    </span>
                    <span className={`shrink-0 overflow-hidden transition-[width,opacity] duration-300 ease-in-out ${collapsed ? "w-0 opacity-0" : "w-[15px] opacity-100"}`} aria-hidden="true">
                      <ChevronDown size={15} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </span>
                    {isActive && <span aria-hidden="true" className="absolute right-0 top-0 bottom-0 w-[3px] bg-[#0F6CBD]" />}
                    {collapsed && (
                      <span className="absolute left-full ml-2 px-2 py-1 bg-[#111827] text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                        {label}
                      </span>
                    )}
                  </button>
                  {!collapsed && isOpen && (
                    <div id={submenuId} className="py-1">
                      {children.map((child) => {
                        const selected = activeId === child.id;
                        return (
                          <button
                            key={child.id}
                            type="button"
                            onClick={() => {
                              onNavigate(child.id);
                              setMobileOpen(false);
                            }}
                            aria-current={selected ? "page" : undefined}
                            className={`w-full pl-10 pr-3 py-2 text-left text-xs transition-colors ${
                              selected
                                ? "font-semibold text-[#0F6CBD] bg-[#F8FBFF]"
                                : "text-[#6B7280] hover:bg-[#F8FBFF] hover:text-[#0F6CBD]"
                            }`}
                          >
                            {child.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onNavigate(id);
                  setMobileOpen(false);
                }}
                aria-current={isActive ? "page" : undefined}
                aria-label={collapsed ? label : undefined}
                className={`w-full h-10 shrink-0 flex items-center ${collapsed ? "justify-start gap-0 px-0" : "justify-start gap-3 px-3"} py-2.5 text-left transition-all duration-300 ease-in-out relative group ${
                  isActive
                    ? "bg-[#EFF6FF] text-[#0F6CBD] font-semibold"
                    : "text-[#6B7280] hover:bg-[#EFF6FF] hover:text-[#111827]"
                }`}
              >
                <Icon size={17} className={`h-[17px] w-[17px] shrink-0 transition-all duration-300 ease-in-out ${collapsed ? "mx-[21px]" : "mx-0"} ${isActive ? "text-[#0F6CBD]" : "text-[#6B7280]"}`} />
                <span
                  aria-hidden={collapsed}
                  className={`text-sm flex-1 truncate whitespace-nowrap overflow-hidden transition-[max-width,opacity,transform] duration-300 ease-in-out ${collapsed ? "max-w-0 opacity-0 -translate-x-1" : "max-w-[140px] opacity-100 translate-x-0"}`}
                >
                  {label}
                </span>
                {badge > 0 && !collapsed && (
                  <span className="min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] leading-5 font-bold text-center">
                    {badge}
                  </span>
                )}
                {isActive && <span aria-hidden="true" className="absolute right-0 top-0 bottom-0 w-[3px] bg-[#0F6CBD]" />}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-[#111827] text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                    {label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className={`hidden md:flex h-11 shrink-0 items-center transition-all duration-300 ease-in-out text-sm text-[#6B7280] hover:bg-[#EFF6FF] hover:text-[#1F2937] border-t border-[#D6E4F7] ${collapsed ? "justify-start px-0" : "gap-2 px-3"}`}
        >
          {collapsed ? <ChevronRight size={16} className="mx-[22px] shrink-0 transition-all duration-300 ease-in-out" /> : <ChevronLeft size={16} className="mx-0 shrink-0 transition-all duration-300 ease-in-out" />}
          <span className={`whitespace-nowrap overflow-hidden transition-[max-width,opacity,transform] duration-300 ease-in-out ${collapsed ? "max-w-0 opacity-0 -translate-x-1" : "max-w-20 opacity-100 translate-x-0"}`}>
            Collapse
          </span>
        </button>
      </aside>
    </>
  );
}

export default Sidebar;
