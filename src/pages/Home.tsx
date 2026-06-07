import { useState } from "react";
import { useAuth } from "../lib/auth";
import { useNavigate } from "react-router";
import { BookOpen } from "lucide-react";
import { cn } from "../lib/utils";

export default function Home() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<"menu" | "login" | "register" | "admin">("menu");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [appUsername, setAppUsername] = useState("");
  const [appCode, setAppCode] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If user is already logged in
  if (user && mode === "menu") {
    return (
      <div className="p-[20px] flex flex-col items-center">
        <div className="mt-[20px] mb-[24px] flex h-[80px] w-[80px] items-center justify-center rounded-[24px] bg-[#EEF2FF]">
          <BookOpen className="h-[40px] w-[40px] text-[#6C63FF]" />
        </div>
        <h1 className="m-0 text-[22px] font-bold tracking-tight text-[#111827]">Assalomu alaykum!</h1>
        <p className="mt-[4px] mb-[32px] text-center text-[#6B7280] text-[14px]">@{user.appUsername} • {user.fullName}</p>
        
        <div className="w-full flex mt-[10px] items-center justify-center">
           <button
            onClick={() => navigate("/test")}
            className="w-full bg-[#6C63FF] text-white py-[16px] rounded-[16px] font-bold shadow-lg shadow-[#6c63ff33] active:scale-95 transition-all outline-none border-none"
          >
            Testni boshlash
          </button>
        </div>
      </div>
    );
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone, appUsername, appCode })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      login(data.token, data.user);
      navigate("/");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appUsername, appCode })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      login(data.token, data.user);
      navigate("/");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/auth/admin", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: adminCode })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      login(data.token, { id: 0, isAdmin: true, fullName: "Admin" });
      navigate("/admin");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center p-[20px] pb-24">
      {mode === "menu" ? (
        <div className="w-full flex flex-col items-center">
          {/* Main Card */}
          <div className="w-full bg-white rounded-[24px] p-6 shadow-sm border border-[#E5E7EB] mb-6 flex flex-col items-center text-center">
            <div className="w-full aspect-square max-w-[280px] mb-6 overflow-hidden flex items-center justify-center">
              <img src="https://images.unsplash.com/photo-1632516643720-e7f0d0e1580c?q=80&w=600&auto=format&fit=crop" alt="Math" className="w-[80%] object-contain" />
            </div>
            <h1 className="text-[24px] font-bold text-[#6C63FF] m-0 mb-3">Xush Kelibsiz!</h1>
            <p className="text-[#4B5563] text-[15px] leading-relaxed m-0 px-2">
              Matematikani oson va qiziqarli usulda o'rganing. Imtihonlarga biz bilan tayyorlaning.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="w-full flex flex-col gap-[16px] mb-8">
            <button onClick={() => setMode("login")} className="w-full rounded-[16px] bg-[#6C63FF] py-[16px] font-semibold text-white shadow-sm flex items-center justify-between px-6 active:scale-95 transition-transform border-none outline-none cursor-pointer">
              <div className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                <span className="text-[18px]">Kirish</span>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
            <button onClick={() => setMode("register")} className="w-full rounded-[16px] bg-white border-[2px] border-[#6C63FF] py-[16px] font-semibold text-[#6C63FF] flex items-center justify-between px-6 active:scale-95 transition-transform outline-none cursor-pointer">
              <div className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
                <span className="text-[18px]">Ro'yxatdan o'tish</span>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>

          {/* Admin Link */}
          <button onClick={() => setMode("admin")} className="flex items-center gap-2 mb-10 text-[14px] font-semibold text-[#4B5563] bg-transparent border-none cursor-pointer outline-none hover:text-[#111827]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="3"/><line x1="12" y1="14" x2="12" y2="16"/></svg>
            Admin sifatida kirish
          </button>

          {/* Stats */}
          <div className="w-full grid grid-cols-2 gap-4">
            <div className="bg-white rounded-[20px] p-5 shadow-sm border border-[#E5E7EB]">
              <div className="text-[#6C63FF] mb-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <h3 className="text-[20px] font-bold text-[#111827] m-0 mb-1">10,000+</h3>
              <p className="text-[12px] font-medium text-[#6B7280] m-0">Foydalanuvchilar</p>
            </div>
            <div className="bg-white rounded-[20px] p-5 shadow-sm border border-[#E5E7EB]">
              <div className="text-[#6C63FF] mb-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              </div>
              <h3 className="text-[20px] font-bold text-[#111827] m-0 mb-1">500+</h3>
              <p className="text-[12px] font-medium text-[#6B7280] m-0">Test Savollari</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full flex-1 flex items-center justify-center">
        <div className="w-full rounded-[24px] bg-white p-[24px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-[#E5E7EB]">
          <h2 className="mb-[24px] mt-0 text-[20px] font-bold text-[#111827]">
            {mode === "register" ? "Ro'yxatdan o'tish" : mode === "login" ? "Tizimga kirish" : "Admin Panel"}
          </h2>
          
          <form className="flex flex-col gap-[16px]" onSubmit={mode === "register" ? handleRegister : mode === "login" ? handleLogin : handleAdmin}>
            {mode === "register" && (
              <>
                <div className="flex flex-col gap-[8px]">
                  <label className="text-[12px] font-semibold text-[#6B7280]">Ism va Familiya</label>
                  <input required value={fullName} onChange={e => setFullName(e.target.value)} className="w-full rounded-[12px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] text-[14px]" placeholder="Ali Valiyev" />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <label className="text-[12px] font-semibold text-[#6B7280]">Telefon raqam</label>
                  <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full rounded-[12px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] text-[14px]" placeholder="+998901234567" />
                </div>
              </>
            )}
            
            {(mode === "register" || mode === "login") && (
              <>
                <div className="flex flex-col gap-[8px]">
                  <label className="text-[12px] font-semibold text-[#6B7280]">Username</label>
                  <input required value={appUsername} onChange={e => setAppUsername(e.target.value)} className="w-full rounded-[12px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] text-[14px]" placeholder="math_user" />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <label className="text-[12px] font-semibold text-[#6B7280]">Parol (Kod)</label>
                  <input required type="password" value={appCode} onChange={e => setAppCode(e.target.value)} className="w-full rounded-[12px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] text-[14px]" placeholder="••••••••" />
                </div>
              </>
            )}

            {mode === "admin" && (
              <div className="flex flex-col gap-[8px]">
                <label className="text-[12px] font-semibold text-[#6B7280]">Maxfiy Kod</label>
                <input required type="password" value={adminCode} onChange={e => setAdminCode(e.target.value)} className="w-full rounded-[12px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] text-[14px]" placeholder="••••••••" />
              </div>
            )}

            {error && <p className="text-[14px] font-medium text-[#EF4444] m-0">{error}</p>}
            
            <button disabled={loading} type="submit" className="mt-[8px] w-full rounded-[12px] bg-[#6C63FF] py-[14px] font-semibold text-white outline-none border-none active:scale-95 transition-transform disabled:opacity-70 cursor-pointer text-[14px]">
              {loading ? "Kuting..." : "Davom etish"}
            </button>
          </form>

          <button onClick={() => { setMode("menu"); setError(""); }} className="mt-[24px] w-full text-[14px] font-medium text-[#9CA3AF] bg-transparent border-none outline-none cursor-pointer hover:text-[#6B7280]">
            Ortga qaytish
          </button>
        </div>
        </div>
      )}
    </div>
  );
}
