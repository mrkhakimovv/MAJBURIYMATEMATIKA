import { useState, useEffect } from "react";
import { useAuth } from "../lib/auth";
import { Question } from "../types";
import { CheckCircle2, XCircle, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

export default function Quiz() {
  const { token, user, updateUser } = useAuth();
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number>(0);

  const fetchQuestion = async () => {
    setLoading(true);
    setSelectedIdx(null);
    setStartTime(Date.now());
    try {
      const res = await fetch("/api/questions/random", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setQuestion(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestion();
  }, []);

  const handleAnswer = async (idx: number) => {
    if (selectedIdx !== null || !question) return;
    setSelectedIdx(idx);
    
    const timeSpentMs = Date.now() - startTime;
    const isCorrect = idx === question.correctIndex;
    
    // Update local context manually
    updateUser({
      totalTests: user.totalTests + 1,
      totalCorrect: isCorrect ? user.totalCorrect + 1 : user.totalCorrect,
      timeSpent: user.timeSpent + Math.round(timeSpentMs / 1000)
    });

    // Send to server
    try {
      await fetch(`/api/users/${user.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          totalTests: user.totalTests + 1,
          totalCorrect: isCorrect ? user.totalCorrect + 1 : user.totalCorrect,
          timeSpent: user.timeSpent + Math.round(timeSpentMs / 1000)
        })
      });
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!question) {
    return (
      <div className="flex h-screen flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h2 className="mb-2 text-xl font-bold text-slate-800">Barcha testlar ishlangan!</h2>
        <p className="text-slate-500">Hozircha yangi testlar yo'q. Keyinroq qayta urinib ko'ring.</p>
      </div>
    );
  }

  const isCorrect = selectedIdx === question.correctIndex;

  return (
    <div className="flex flex-col p-[20px] pb-24">
      {/* Top Header Section */}
      <div className="flex justify-between items-end mb-[16px]">
        <div>
          <div className="text-[12px] font-bold text-[#6B7280] uppercase tracking-wider mb-1">PROGRESS</div>
          <div className="text-[24px] font-bold text-[#111827] leading-none">{user.totalTests + 1}-savol</div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EEF2FF] text-[#6C63FF] rounded-full text-[14px] font-semibold">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          00:43
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-[6px] bg-[#EEF2FF] rounded-full mb[24px] mb-6 overflow-hidden">
        <div className="h-full bg-[#6C63FF] w-[60%] rounded-full"></div>
      </div>

      <div className="bg-white p-5 rounded-[24px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-[#E5E7EB] mb-4">
        
        <div className="flex justify-between items-center mb-4">
          <div className="bg-[#F3F4F6] text-[#374151] px-3 py-1 rounded-full text-[13px] font-medium capitalize">
            {question.difficulty === "easy" ? "Oson" : question.difficulty === "medium" ? "O'rta" : "Qiyin"}
          </div>
          <div className="flex gap-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#6C63FF" stroke="#6C63FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill={question.difficulty !== "easy" ? "#6C63FF" : "none"} stroke={question.difficulty !== "easy" ? "#6C63FF" : "#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill={question.difficulty === "hard" ? "#6C63FF" : "none"} stroke={question.difficulty === "hard" ? "#6C63FF" : "#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
        </div>

        <div className="text-[17px] font-medium text-[#111827] leading-[1.5] mb-6 whitespace-pre-wrap">
          {question.text}
        </div>

        {question.imageData && (
          <div className="w-full bg-[#f8f9fa] rounded-2xl p-4 flex items-center justify-center overflow-hidden border border-[#E5E7EB] border-dashed">
            <img src={question.imageData} alt="Question" className="max-w-[120px] max-h-[120px] object-contain mix-blend-multiply" />
          </div>
        )}
      </div>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {question.options.map((opt, i) => {
          const isSelected = selectedIdx === i;
          const isCorrectOption = i === question.correctIndex;
          const showCorrect = selectedIdx !== null && isCorrectOption;
          const showWrong = selectedIdx !== null && isSelected && !isCorrectOption;

          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={selectedIdx !== null}
              className={cn(
                "bg-white border text-left flex items-center gap-4 px-4 py-3.5 rounded-[20px] transition-all outline-none",
                selectedIdx === null ? "border-[#E5E7EB] hover:border-[#6C63FF] cursor-pointer" : "cursor-default",
                showCorrect ? "border-[#10B981] bg-[#ECFDF5]" : "",
                showWrong ? "border-[#EF4444] bg-[#FEF2F2]" : "",
                selectedIdx !== null && !showCorrect && !showWrong ? "border-[#E5E7EB] opacity-60" : "shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)]"
              )}
            >
              <div className={cn(
                "w-[40px] h-[40px] rounded-[14px] flex items-center justify-center font-bold text-[16px] shrink-0",
                showCorrect ? "bg-[#10B981] text-white" : 
                showWrong ? "bg-[#EF4444] text-white" : 
                "bg-[#EEF2FF] text-[#6C63FF]"
              )}>
                {["A", "B", "C", "D"][i]}
              </div>
              <span className={cn(
                "text-[16px] font-medium",
                showCorrect ? "text-[#065F46]" : showWrong ? "text-[#991B1B]" : "text-[#1F2937]"
              )}>{opt}</span>
            </button>
          );
        })}
      </div>

      {selectedIdx !== null && (
        <div className="mt-8 flex justify-center w-full">
          <button
            onClick={fetchQuestion}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#6C63FF] py-[16px] px-8 font-bold text-white shadow-lg active:scale-95 transition-transform border-none outline-none w-full"
          >
            Keyingi savol <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
