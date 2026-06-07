import { useEffect, useState } from "react";
import { User } from "../types";
import { useAuth } from "../lib/auth";
import { Trophy, Search, Loader2 } from "lucide-react";

export default function Rating() {
  const { token, user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/users/rating", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, [token]);

  const filtered = users.filter(u => 
    u.fullName.toLowerCase().includes(search.toLowerCase()) || 
    u.appUsername.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col p-[20px] pb-[100px]">
      <div className="relative mb-[24px]">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <Search className="h-5 w-5 text-[#9CA3AF]" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-[16px] border-none bg-white py-4 pl-12 pr-4 text-[14px] font-medium shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] focus:ring-2 focus:ring-[#6C63FF] outline-none transition-all placeholder:text-[#9CA3AF]"
          placeholder="Foydalanuvchilarni izlash..."
        />
      </div>

      {loading ? (
        <div className="flex py-10 justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#6C63FF]" />
        </div>
      ) : (
        <>
          {/* Top 3 Podium */}
          {!search && filtered.length >= 3 && (
            <div className="flex justify-center items-end gap-6 mb-[32px] mt-4">
              {/* 2nd Place */}
              <div className="flex flex-col items-center">
                <div className="relative mb-2">
                  <div className="w-[64px] h-[64px] rounded-full p-1 bg-gradient-to-b from-[#E5E7EB] to-[#D1D5DB] shadow-sm">
                    <div className="w-full h-full rounded-full bg-slate-200 border-2 border-white overflow-hidden flex items-center justify-center text-slate-500 font-bold text-lg">
                      {filtered[1].fullName.substring(0, 1)}
                    </div>
                  </div>
                  <div className="absolute -bottom-2 right-0 w-[24px] h-[24px] rounded-full bg-[#E5E7EB] border-2 border-white flex items-center justify-center text-[12px] font-bold text-[#4B5563]">2</div>
                </div>
                <div className="text-[13px] font-bold text-[#111827]">{filtered[1].fullName.split(' ')[0]} {filtered[1].fullName.split(' ')[1]?.[0]}.</div>
              </div>

              {/* 1st Place */}
              <div className="flex flex-col items-center -translate-y-4">
                <div className="relative mb-2">
                  <div className="w-[84px] h-[84px] rounded-full p-1 bg-gradient-to-b from-[#6C63FF] to-[#A5A1FF] shadow-md">
                    <div className="w-full h-full rounded-full bg-purple-100 border-[3px] border-white overflow-hidden flex items-center justify-center text-[#6C63FF] font-bold text-2xl">
                      {filtered[0].fullName.substring(0, 1)}
                    </div>
                  </div>
                  <div className="absolute -bottom-2 right-0 w-[28px] h-[28px] rounded-full bg-[#6C63FF] border-[3px] border-white flex items-center justify-center text-white">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  </div>
                </div>
                <div className="text-[16px] font-bold text-[#6C63FF]">{filtered[0].fullName.split(' ')[0]} {filtered[0].fullName.split(' ')[1]?.[0]}.</div>
              </div>

              {/* 3rd Place */}
              <div className="flex flex-col items-center">
                <div className="relative mb-2">
                  <div className="w-[60px] h-[60px] rounded-full p-1 bg-gradient-to-b from-[#E5E7EB] to-[#D1D5DB] shadow-sm">
                    <div className="w-full h-full rounded-full bg-orange-100 border-2 border-white overflow-hidden flex items-center justify-center text-orange-600 font-bold text-lg">
                      {filtered[2].fullName.substring(0, 1)}
                    </div>
                  </div>
                  <div className="absolute -bottom-2 right-0 w-[24px] h-[24px] rounded-full bg-[#E5E7EB] border-2 border-white flex items-center justify-center text-[12px] font-bold text-[#4B5563]">3</div>
                </div>
                <div className="text-[13px] font-bold text-[#111827]">{filtered[2].fullName.split(' ')[0]} {filtered[2].fullName.split(' ')[1]?.[0]}.</div>
              </div>
            </div>
          )}

          <h3 className="m-0 mb-[16px] text-[18px] font-bold text-[#111827]">Umumiy reyting</h3>

          <div className="flex flex-col gap-[12px]">
            {filtered.map((u, i) => {
              // Hide top 3 from list if not searching
              if (!search && i < 3) return null;
              
              const isMe = u.id === currentUser?.id;

              return (
                <div 
                  key={u.id}
                  className={cn(
                    "flex items-center gap-[16px] p-[16px] rounded-[20px] transition-all",
                    isMe 
                      ? "bg-[#6C63FF] text-white shadow-md" 
                      : "bg-white text-[#111827] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)]"
                  )}
                >
                  <div className={cn("w-[24px] text-center font-bold text-[15px]", isMe ? "text-white/80" : "text-[#9CA3AF]")}>
                    {i + 1}
                  </div>
                  
                  <div className={cn(
                    "w-[44px] h-[44px] rounded-full flex items-center justify-center font-bold text-[18px]",
                    isMe ? "bg-white text-[#6C63FF]" : "bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600"
                  )}>
                    {u.fullName.substring(0, 1)}
                  </div>

                  <div className="flex-1 overflow-hidden">
                    <div className={cn("font-bold text-[16px] truncate mb-0.5", isMe ? "text-white" : "text-[#111827]")}>
                      {u.fullName}
                    </div>
                    <div className={cn("text-[12px] font-medium", isMe ? "text-white/80" : "text-[#6B7280]")}>
                      To'g'ri javoblar: {u.totalCorrect}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 font-bold text-[14px]">
                    <span className={isMe ? "text-white" : "text-[#6C63FF]"}>{Math.round(u.totalCorrect / Math.max(u.totalTests, 1) * 100)}%</span>
                    {i % 3 === 0 ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={isMe ? "text-white" : "text-[#10B981]"}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                    ) : i % 3 === 1 ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={isMe ? "text-white" : "text-[#EF4444]"}><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
                    ) : (
                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={isMe ? "text-white" : "text-[#9CA3AF]"}><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
