import { useState } from "react";
import { useAuth } from "../lib/auth";
import { LogOut, User as UserIcon } from "lucide-react";

export default function Profile() {
  const { user, logout } = useAuth();
  
  if (!user) return null;

  return (
    <div className="flex flex-col p-[20px] pb-[100px]">
      <div className="flex flex-col items-center mb-[24px]">
        <div className="relative mb-[16px]">
          {/* Avatar Base */}
          <div className="w-[120px] h-[120px] rounded-full p-[2px] bg-white shadow-sm flex items-center justify-center">
            <div className="w-full h-full rounded-full flex items-center justify-center text-white text-[48px] font-medium tracking-tight" style={{ background: '#6C63FF' }}>
              {user.fullName.split(' ').map(n => n[0]).join('.').toUpperCase()}
            </div>
          </div>
          {/* Camera icon badge */}
          <button className="absolute bottom-0 right-2 w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center shadow-md border-none cursor-pointer outline-none text-[#6C63FF]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
          </button>
        </div>
        <h3 className="m-0 text-[20px] font-bold text-[#111827]">{user.fullName}</h3>
        <p className="m-0 mt-1 text-[14px] text-[#6B7280]">@{user.appUsername}</p>
      </div>

      <div className="bg-white rounded-[20px] p-[20px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] mb-[16px] flex items-center gap-4">
        <div className="w-[56px] h-[56px] bg-[#F5F3FF] rounded-[16px] flex items-center justify-center text-[#6C63FF]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="13" r="2"/><path d="M10 17v-4"/></svg>
        </div>
        <div>
          <div className="text-[11px] font-bold text-[#4B5563] uppercase tracking-wider mb-1">UMUMIY TESTLAR</div>
          <div className="text-[24px] font-bold text-[#111827] leading-none">{user.totalTests}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[16px] mb-[32px]">
        <div className="bg-white p-[20px] rounded-[20px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#F3F4F6]">
          <div className="w-[40px] h-[40px] bg-[#ECFDF5] rounded[12px] rounded-xl flex items-center justify-center text-[#10B981] mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <div className="text-[13px] font-semibold text-[#4B5563] mb-1">To'g'ri</div>
          <div className="text-[22px] font-bold text-[#111827] leading-none">{Math.round(user.totalCorrect / Math.max(user.totalTests, 1) * 100)}%</div>
        </div>
        <div className="bg-white p-[20px] rounded-[20px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#F3F4F6]">
          <div className="w-[40px] h-[40px] bg-[#FFF7ED] rounded-xl flex items-center justify-center text-[#F97316] mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div className="text-[13px] font-semibold text-[#4B5563] mb-1">Sarflangan vaqt</div>
          <div className="text-[22px] font-bold text-[#111827] leading-none">{user.timeSpent}s</div>
        </div>
      </div>

      <div className="mb-[24px]">
        <h4 className="text-[12px] font-bold text-[#4B5563] uppercase tracking-wider mb-[16px] ml-1">OXIRGI YUTUQLAR</h4>
        <div className="grid grid-cols-3 gap-[12px]">
          <div className="bg-white p-3 rounded-[20px] flex flex-col items-center justify-center shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#F3F4F6] aspect-square">
            <div className="w-[48px] h-[48px] rounded-full bg-slate-100 mb-2 flex items-center justify-center shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-tr from-yellow-200 to-yellow-50 opacity-50"></div>
               <span className="text-[24px] relative z-10">🏅</span>
            </div>
            <span className="text-[12px] font-bold text-[#111827]">Tezkor</span>
          </div>
          <div className="bg-white p-3 rounded-[20px] flex flex-col items-center justify-center shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#F3F4F6] aspect-square">
            <div className="w-[48px] h-[48px] rounded-full bg-slate-100 mb-2 flex items-center justify-center shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-tr from-[#6C63FF] to-purple-800"></div>
               <span className="text-[24px] relative z-10">🏆</span>
            </div>
            <span className="text-[12px] font-bold text-[#111827]">Matematik</span>
          </div>
          <div className="bg-white p-3 rounded-[20px] flex flex-col items-center justify-center shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#F3F4F6] aspect-square">
            <div className="w-[48px] h-[48px] rounded-full bg-slate-100 mb-2 flex items-center justify-center shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-gray-50 opacity-50"></div>
               <span className="text-[24px] opacity-20 relative z-10">🛡️</span>
            </div>
            <span className="text-[12px] font-bold text-[#9CA3AF]">Master</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[12px]">
        <button className="w-full bg-white rounded-[16px] p-[20px] flex items-center gap-4 border-none outline-none cursor-pointer shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] active:scale-95 transition-transform text-[#111827]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6C63FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/><path d="M12 2v2"/><path d="M12 20v2"/></svg>
          <span className="flex-1 text-left font-medium text-[15px]">Testlar tarixi</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>

        <button className="w-full bg-white rounded-[16px] p-[20px] flex items-center gap-4 border-none outline-none cursor-pointer shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] active:scale-95 transition-transform text-[#111827]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6C63FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          <span className="flex-1 text-left font-medium text-[15px]">Saqlangan masalalar</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>

        <button onClick={logout} className="w-full bg-white rounded-[16px] p-[20px] flex items-center gap-4 border-none outline-none cursor-pointer shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] active:scale-95 transition-transform text-[#EF4444]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span className="flex-1 text-left font-medium text-[15px]">Chiqish</span>
        </button>
      </div>
    </div>
  );
}
