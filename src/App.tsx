/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import { AuthProvider, useAuth } from "./lib/auth";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Rating from "./pages/Rating";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import BottomNav from "./components/BottomNav";

function ProtectedRoute({ children, reqAdmin = false }: { children: React.ReactNode, reqAdmin?: boolean }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="flex h-screen items-center justify-center">Yuklanmoqda...</div>;
  if (!user) return <Navigate to="/" replace />;
  if (reqAdmin && !user.isAdmin) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function MainLayout() {
  const { user } = useAuth();
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col bg-[#F9FAFB] shadow-xl text-[#1F2937] overflow-hidden relative font-sans">
      <div className="flex items-center justify-between px-5 pt-8 pb-4 shrink-0 relative z-10">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6C63FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 4 6 4 12 12 6 20 18 20" />
          </svg>
          <h1 className="text-[20px] font-bold text-[#6C63FF] tracking-tight m-0">Majburiy Matematika</h1>
        </div>
        <button className="bg-transparent border-none outline-none cursor-pointer text-[#1F2937]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pb-[80px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/test" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
          <Route path="/reyting" element={<ProtectedRoute><Rating /></ProtectedRoute>} />
          <Route path="/profil" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/admin/*" element={<ProtectedRoute reqAdmin><Admin /></ProtectedRoute>} />
        </Routes>
      </div>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <MainLayout />
      </Router>
    </AuthProvider>
  );
}
