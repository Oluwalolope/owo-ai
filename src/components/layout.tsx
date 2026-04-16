import { Outlet, Link, useLocation } from "react-router";
import { MessageCircle, Briefcase, Wallet, Award, User } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: MessageCircle, label: "Chat" },
    { path: "/gigs", icon: Briefcase, label: "Gigs" },
    { path: "/expenses", icon: Wallet, label: "Expenses" },
    { path: "/opportunities", icon: Award, label: "Alerts" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Main content area */}
      <div className="flex-1 overflow-hidden">
        <Outlet />
      </div>

      {/* Bottom Navigation */}
      <nav className="border-t bg-white/80 backdrop-blur-lg">
        <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 transition-colors ${
                  isActive ? "text-emerald-600" : "text-gray-500"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "fill-emerald-100" : ""}`} />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
