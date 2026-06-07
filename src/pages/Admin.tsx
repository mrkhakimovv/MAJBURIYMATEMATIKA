import { Routes, Route, Link, useNavigate } from "react-router";
import { useAuth } from "../lib/auth";
import { PlusCircle, List, Users, BarChart2, LogOut, ArrowLeft, Download } from "lucide-react";
import { useEffect, useState } from "react";

function AdminMenu() {
  const { logout } = useAuth();
  
  const links = [
    { name: "Test yaratish", path: "create", icon: PlusCircle, color: "text-white", bg: "bg-[#6C63FF]", wrapper: "bg-[#5A52D5]", tx: "text-white" },
    { name: "Barcha testlar", path: "questions", icon: List, color: "text-[#6B7280]", bg: "bg-white", wrapper: "bg-[#E5E7EB]", tx: "text-[#111827]" },
    { name: "Foydalanuvchilar", path: "users", icon: Users, color: "text-[#4B5563]", bg: "bg-white", wrapper: "bg-[#E5E7EB]", tx: "text-[#111827]" },
    { name: "Statistika", path: "stats", icon: BarChart2, color: "text-[#6C63FF]", bg: "bg-white", wrapper: "bg-[#EEF2FF]", tx: "text-[#111827]" },
  ];

  return (
    <div className="flex flex-col p-[20px] pb-[100px]">
      <div className="mb-[24px]">
        <div className="flex justify-between items-start mb-[4px]">
          <div>
            <div className="text-[12px] font-bold text-[#6B7280] uppercase tracking-wider mb-1">ADMIN PANELI</div>
            <h1 className="m-0 text-[22px] font-bold text-[#111827]">Xayrli kun, Admin</h1>
          </div>
          <button onClick={logout} className="flex items-center gap-2 rounded-full border border-[#6C63FF] text-[#6C63FF] bg-transparent py-2 px-4 shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] cursor-pointer text-[13px] font-bold outline-none">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            User rejimiga o'tish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[16px] mb-[16px]">
        <div className="bg-white rounded-[20px] p-[16px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border-l-[4px] border-l-[#6C63FF] border-y border-r border-[#E5E7EB]">
          <div className="text-[12px] font-bold text-[#4B5563] mb-1 leading-tight">Jami<br/>Foydalanuvchilar</div>
          <div className="flex items-end gap-2">
            <div className="text-[24px] font-bold text-[#111827] leading-none">1,284</div>
            <div className="text-[10px] font-bold text-[#6C63FF] bg-[#EEF2FF] px-1.5 py-0.5 rounded-md mb-0.5">+12%</div>
          </div>
        </div>
        <div className="bg-white rounded-[20px] p-[16px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border-l-[4px] border-l-[#1F2937] border-y border-r border-[#E5E7EB]">
          <div className="text-[12px] font-bold text-[#4B5563] mb-1 leading-tight">Jami Testlar<br/>&nbsp;</div>
          <div className="flex items-end gap-2">
            <div className="text-[24px] font-bold text-[#111827] leading-none">450</div>
            <div className="text-[10px] font-bold text-[#4B5563] bg-[#F3F4F6] px-1.5 py-0.5 rounded-md mb-0.5">New</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[20px] p-[20px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#E5E7EB] mb-[24px] flex justify-between items-center">
        <div>
          <div className="text-[13px] font-bold text-[#4B5563] mb-1">O'rtacha Aniqlik</div>
          <div className="text-[28px] font-bold text-[#111827] leading-none">76.4%</div>
        </div>
        <div className="relative w-[56px] h-[56px]">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path className="text-[#E5E7EB]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
            <path className="text-[#6C63FF]" strokeDasharray="76.4, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#111827]">KPI</div>
        </div>
      </div>

      <h3 className="m-0 mb-[16px] text-[20px] font-bold text-[#111827]">Boshqaruv</h3>
      <div className="grid grid-cols-2 gap-[16px] mb-[32px]">
        {links.map((v) => (
          <Link key={v.path} to={v.path} className={`flex flex-col items-center justify-center gap-4 rounded-[24px] p-6 shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#E5E7EB] transition-transform active:scale-[0.98] outline-none no-underline aspect-[4/3] ${v.bg === 'bg-[#6C63FF]' ? 'bg-[#6C63FF] border-none' : 'bg-white'}`}>
            <div className={`flex h-[56px] w-[56px] items-center justify-center rounded-full ${v.bg === 'bg-[#6C63FF]' ? 'bg-[rgba(255,255,255,0.2)]' : 'bg-[#F3F4F6]'}`}>
              {v.path === 'create' ? (
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
              ) : v.path === 'questions' ? (
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-[#6B7280]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              ) : v.path === 'users' ? (
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-[#6B7280]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              ) : (
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-[#6C63FF]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              )}
            </div>
            <span className={`text-[14px] font-bold text-center leading-tight ${v.bg === 'bg-[#6C63FF]' ? 'text-white' : 'text-[#111827]'}`}>{v.name}</span>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-[24px] p-[20px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#E5E7EB]">
        <div className="flex justify-between items-center mb-[20px]">
          <h4 className="m-0 text-[12px] font-bold text-[#111827] uppercase tracking-wider">OXIRGI HARAKATLAR</h4>
          <span className="text-[12px] font-bold text-[#6C63FF] cursor-pointer">Barchasi</span>
        </div>
        <div className="flex flex-col gap-[20px]">
          <div className="flex gap-[16px] items-center border-b border-[#F3F4F6] pb-[20px]">
            <div className="w-[40px] h-[40px] rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#4B5563] shrink-0">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </div>
            <div>
               <div className="text-[14px] font-semibold text-[#111827] mb-1">"Logarifm" testi yangilandi</div>
               <div className="text-[12px] text-[#6B7280]">2 daqiqa oldin</div>
            </div>
          </div>
          <div className="flex gap-[16px] items-center">
            <div className="w-[40px] h-[40px] rounded-full bg-[#EEF2FF] flex items-center justify-center text-[#6C63FF] shrink-0">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
            </div>
            <div>
               <div className="text-[14px] font-semibold text-[#111827] mb-1">Yangi admin qo'shildi</div>
               <div className="text-[12px] text-[#6B7280]">1 soat oldin</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CreateQuestion() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [opts, setOpts] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);
  const [difficulty, setDifficulty] = useState("medium");
  const [img, setImg] = useState("");

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ text, options: opts, correctIndex: correct, difficulty, imageData: img })
    });
    navigate(-1);
  };

  return (
    <div className="flex flex-col p-[20px] pb-[100px]">
      <div className="mb-[24px]">
        <h1 className="text-[22px] font-bold text-[#111827] m-0 mb-1">Yangi savol qo'shish</h1>
        <p className="text-[14px] text-[#4B5563] m-0">Barcha maydonlarni to'ldiring va savol turini tanlang.</p>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-[24px]">
        
        {/* Image */}
        <div>
          <label className="text-[11px] font-bold text-[#4B5563] uppercase tracking-wider mb-[8px] block ml-1">SAVOL RASMI</label>
          <div className="bg-white rounded-[20px] p-[20px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#E5E7EB] relative overflow-hidden">
            <input type="file" accept="image/*" onChange={handleImage} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
            <div className="border-[2px] border-dashed border-[#CBD5E1] rounded-[16px] p-[32px] flex flex-col items-center justify-center bg-[#F8FAFC]">
              {img ? (
                <img src={img} className="max-h-[120px] object-contain rounded-lg" alt="Preview" />
              ) : (
                <>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6C63FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  <p className="text-[14px] text-[#4B5563] text-center m-0 max-w-[200px]">Rasm yuklash uchun bosing yoki tortib keling</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <label className="text-[11px] font-bold text-[#4B5563] uppercase tracking-wider mb-[8px] block ml-1">SAVOL MATNI (IXTIYORIY)</label>
          <div className="bg-white rounded-[20px] p-[16px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#E5E7EB]">
            <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full bg-transparent border-none p-0 min-h-[80px] text-[15px] outline-none text-[#111827] placeholder:text-[#9CA3AF] resize-none" placeholder="Matematik ifodani kiriting..."></textarea>
          </div>
        </div>

        {/* Options */}
        <div>
          <label className="text-[11px] font-bold text-[#4B5563] uppercase tracking-wider mb-[8px] block ml-1">VARIANTLAR VA TO'G'RI JAVOB</label>
          <div className="flex flex-col gap-[12px]">
            {[0,1,2,3].map(i => (
              <div key={i} className="bg-white rounded-[16px] p-[12px] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#E5E7EB] flex items-center gap-[12px]">
                <div className="w-[32px] h-[32px] rounded-[10px] bg-[#EEF2FF] text-[#6C63FF] font-bold flex items-center justify-center shrink-0">
                  {['A','B','C','D'][i]}
                </div>
                <input required value={opts[i]} onChange={e=>{const n=[...opts];n[i]=e.target.value;setOpts(n)}} className="flex-1 bg-transparent border-none outline-none text-[15px] text-[#111827] placeholder:text-[#9CA3AF]" placeholder={`Variant ${['A','B','C','D'][i]}`} />
                <button type="button" onClick={() => setCorrect(i)} className="w-[24px] h-[24px] rounded-full border-[2px] cursor-pointer flex items-center justify-center shrink-0 bg-white ml-2 transition-colors" style={{borderColor: correct===i ? '#6C63FF' : '#CBD5E1'}}>
                   {correct === i && <div className="w-[12px] h-[12px] rounded-full bg-[#6C63FF]"></div>}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <label className="text-[11px] font-bold text-[#4B5563] uppercase tracking-wider mb-[8px] block ml-1">QIYINCHILIK DARAJASI</label>
          <div className="flex bg-white rounded-[16px] p-1 shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)] border border-[#E5E7EB]">
             {['easy', 'medium', 'hard'].map((d) => (
                <button type="button" key={d} onClick={() => setDifficulty(d)} className={`flex-1 py-[12px] rounded-[12px] font-medium text-[14px] transition-colors outline-none cursor-pointer ${difficulty === d ? 'bg-[#EEF2FF] text-[#6C63FF] border-[1.5px] border-[#6C63FF]' : 'bg-transparent text-[#4B5563] border-[1.5px] border-transparent'}`}>
                  {d === 'easy' ? 'Oson' : d === 'medium' ? "O'rta" : 'Qiyin'}
                </button>
             ))}
          </div>
        </div>

        <button className="w-full rounded-[16px] bg-[#6C63FF] py-[16px] font-semibold text-white mt-[8px] shadow-sm flex items-center justify-center gap-2 border-none outline-none cursor-pointer active:scale-95 transition-transform">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          Yaratish
        </button>
      </form>

      <div className="mt-[32px]">
         <div className="text-[11px] font-bold text-[#4B5563] uppercase tracking-wider mb-[12px] ml-1">MAVJUD STATISTIKALAR</div>
         <div className="grid grid-cols-2 gap-[16px]">
            <div className="bg-[#EEF2FF] rounded-[20px] p-[16px]">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6C63FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mb-2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
               <div className="text-[22px] font-bold text-[#111827] leading-none mb-1">1,240</div>
               <div className="text-[11px] font-medium text-[#6C63FF]">Jami savollar</div>
            </div>
            <div className="bg-white rounded-[20px] p-[16px] border border-[#E5E7EB] shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)]">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mb-2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
               <div className="text-[22px] font-bold text-[#111827] leading-none mb-1">84%</div>
               <div className="text-[11px] font-medium text-[#4B5563]">O'rtacha natija</div>
            </div>
         </div>
      </div>
    </div>
  );
}

function Stats() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ totalUsers: 0, totalCorrect: 0, totalTestsTaken: 0 });
  useEffect(() => {
    fetch("/api/admin/stats", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setStats);
  }, []);

  const downloadXLSX = async () => {
    try {
      const res = await fetch("/api/admin/users-xlsx", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "users.xlsx";
      a.click();
    } catch(e) {
      console.error(e);
    }
  };

  return (
    <div className="flex flex-col p-[20px]">
      <div className="bg-white rounded-[24px] p-[24px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-[#E5E7EB]">
        <div className="flex justify-between items-center mb-[20px]">
          <h2 className="m-0 text-[22px] font-bold text-[#111827]">Umumiy statistika</h2>
          <button 
            onClick={downloadXLSX} 
            className="bg-[#6C63FF] text-white border-none py-[8px] px-[16px] rounded-[10px] text-[12px] font-semibold cursor-pointer active:scale-95 transition-transform"
          >
            YUKLAB OLISH
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-[16px] mb-[16px]">
          <div className="bg-[#EEF2FF] p-[20px] rounded-[20px] text-center w-full">
            <span className="block text-[24px] font-[800] text-[#4F46E5]">{stats.totalUsers}</span>
            <span className="text-[10px] text-[#6366F1] uppercase tracking-[1px] font-semibold">Foydalanuvchilar</span>
          </div>
          <div className="bg-[#EEF2FF] p-[20px] rounded-[20px] text-center w-full">
            <span className="block text-[24px] font-[800] text-[#4F46E5]">{stats.totalTestsTaken}</span>
            <span className="text-[10px] text-[#6366F1] uppercase tracking-[1px] font-semibold">Jami testlar</span>
          </div>
        </div>
        <div className="bg-[#EEF2FF] p-[20px] rounded-[20px] text-center w-full">
          <span className="block text-[24px] font-[800] text-[#4F46E5]">{stats.totalCorrect}</span>
          <span className="text-[12px] text-[#6366F1] uppercase tracking-[1px] font-semibold">To'g'ri javoblar</span>
        </div>
      </div>
    </div>
  )
}

function UsersList() {
  const { token } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/admin/users", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setUsers);
  }, []);

  return (
    <div className="min-h-screen p-6 pt-12 pb-24">
      <h1 className="text-xl font-bold mb-6">Foydalanuvchilar</h1>
      <div className="flex flex-col gap-3">
        {users.map(u => (
          <div key={u.id} className="bg-white rounded-xl p-4 flex justify-between shadow-sm">
            <div>
              <p className="font-bold">{u.fullName}</p>
              <p className="text-xs text-slate-400">@{u.appUsername} • {u.phone}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-green-500">{u.totalCorrect}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function QuestionsList() {
  const { token } = useAuth();
  const [q, setQ] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/admin/questions", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setQ);
  }, []);

  const del = async (id: number) => {
    await fetch("/api/questions/"+id, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    setQ(q.filter(x => x.id !== id));
  }

  return (
    <div className="min-h-screen p-6 pt-12 pb-24">
      <h1 className="text-xl font-bold mb-6">Testlar</h1>
      <div className="flex flex-col gap-3">
        {q.map(x => (
          <div key={x.id} className="bg-white rounded-xl p-4 flex justify-between shadow-sm items-center">
            <p className="font-medium text-sm line-clamp-2">{x.text}</p>
            <button onClick={() => del(x.id)} className="text-red-500 ml-4">O'chirish</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Admin() {
  return (
    <Routes>
      <Route path="/" element={<AdminMenu />} />
      <Route path="/create" element={<CreateQuestion />} />
      <Route path="/stats" element={<Stats />} />
      <Route path="/users" element={<UsersList />} />
      <Route path="/questions" element={<QuestionsList />} />
    </Routes>
  );
}
