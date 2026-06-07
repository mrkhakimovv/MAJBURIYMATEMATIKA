import { Link, useLocation } from "react-router";
import { cn } from "../lib/utils";
import { useAuth } from "../lib/auth";

export default function BottomNav() {
  const location = useLocation();
  const { user } = useAuth();
  
  // Show bottom nav regardless of user auth state if we want to match screenshot 1
  // But screenshot 1 shows 'Kirish' on the Main pane and 'Asosiy' active in BottomNav
  // To avoid breaking the App.tsx logic, App.tsx conditionally renders BottomNav if user is present.
  // Wait, the new requirement might mean the bottom nav is always visible, but our App.tsx says `{user && <BottomNav />}`
  // Let's just update the internal styles of BottomNav to match exactly.
  
  const links = [
    { name: "Asosiy", path: "/", icon: (isActive: boolean) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
    { name: "Test", path: "/test", icon: (isActive: boolean) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
    { name: "Reyting", path: "/reyting", icon: (isActive: boolean) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="18" y="3" width="4" height="18"/><rect x="10" y="8" width="4" height="13"/><rect x="2" y="13" width="4" height="8"/></svg> },
    { name: "Profil", path: "/profil", icon: (isActive: boolean) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
  ];

  if (user?.isAdmin) {
    links.push({ name: "Admin", path: "/admin", icon: (isActive: boolean) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="11" width="6" height="4" rx="1"/><path d="M12 15v2"/></svg> });
  }

  return (
    <nav className="absolute shadow-[0_-2px_6px_-2px_rgba(0,0,0,0.05)] bottom-0 left-0 w-full z-50 h-[70px] bg-white flex items-center px-[10px] rounded-t-[20px]">
      <div className="w-full flex justify-around">
      {links.map((link) => {
        const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
        return (
          <Link
            key={link.path}
            to={link.path}
            className={cn(
              "flex flex-col items-center justify-center gap-[6px] no-underline w-full rounded-xl py-2 transition-colors active:bg-[#F3F4F6]",
              isActive ? "text-[#6C63FF]" : "text-[#6B7280]"
            )}
          >
            {link.icon(isActive)}
            <span className="text-[12px] font-bold tracking-tight">{link.name}</span>
          </Link>
        );
      })}
      </div>
    </nav>
  );
}
