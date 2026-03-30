import { useState } from "react";
import {
  Home, LayoutGrid, User, ShoppingCart, Bell, Rocket, Settings,
  TrendingUp, BarChart3, CalendarDays, Plug, BarChart2, Megaphone,
  Link, Cloud, Filter, ChevronLeft, Menu, Flame,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Rocket, Settings, TrendingUp, BarChart3, CalendarDays,
  Plug, BarChart2, Megaphone, Link, Cloud,
};

const thinIcons = [
  { icon: Home, label: "Home" },
  { icon: LayoutGrid, label: "Apps" },
  { icon: User, label: "Perfil" },
  { icon: ShoppingCart, label: "Carrinho" },
  { icon: Bell, label: "Notificacoes" },
];

interface MenuItem {
  label: string;
  icon: string;
  active: boolean;
  badge: string | null;
}

interface SidebarProps {
  menuItems: MenuItem[];
}

export default function Sidebar({ menuItems }: SidebarProps) {
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 rounded-lg bg-[#1E1E2D] p-2 text-white lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Thin column */}
        <div className="flex w-16 flex-col items-center bg-[#1E1E2D] py-6 gap-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-orange-400">
            <span className="text-sm font-bold text-white">P</span>
          </div>

          <div className="flex flex-1 flex-col items-center gap-4 mt-4">
            {thinIcons.map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                title={label}
              >
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>

        {/* Expanded column */}
        {expanded && (
          <div className="w-56 bg-white border-r border-gray-200 flex flex-col">
            <div className="flex items-center justify-between px-5 py-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">Menu</span>
              <button
                onClick={() => { setExpanded(false); setMobileOpen(false); }}
                className="rounded p-1 text-gray-400 hover:text-gray-600 lg:block hidden"
              >
                <ChevronLeft size={14} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
              {menuItems.map((item) => {
                const Icon = iconMap[item.icon] || BarChart3;
                return (
                  <button
                    key={item.label}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition-all ${
                      item.active
                        ? "bg-gradient-to-r from-purple-600/10 to-orange-400/10 text-orange-500"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon size={18} className={item.active ? "text-purple-600" : ""} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="flex items-center gap-0.5 rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-500">
                        {item.badge} <Flame size={10} />
                      </span>
                    )}
                    {item.label === "Nuvemshop" && (
                      <Filter size={14} className="text-gray-400" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Collapsed state expand button */}
        {!expanded && (
          <button
            onClick={() => setExpanded(true)}
            className="hidden lg:flex absolute top-4 left-16 z-10 h-6 w-6 items-center justify-center rounded-full bg-white border border-gray-200 text-gray-400 shadow-sm hover:text-gray-600"
          >
            <Menu size={12} />
          </button>
        )}
      </aside>
    </>
  );
}
