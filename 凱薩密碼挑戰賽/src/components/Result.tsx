import * as React from "react";
import { motion } from "motion/react";
import { UserInfo } from "../types";
import { Download, RotateCcw, Award, ShieldCheck, Calendar } from "lucide-react";
import { toPng } from "html-to-image";

interface ResultProps {
  user: UserInfo;
  score: number;
  onReset: () => void;
}

export default function Result({ user, score, onReset }: ResultProps) {
  const certificateRef = React.useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleDownload = async () => {
    if (certificateRef.current === null) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(certificateRef.current, { cacheBust: true, quality: 1 });
      const link = document.createElement("a");
      link.download = `凱薩密碼挑戰賽成績單-${user.name}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Oops, something went wrong!", err);
    } finally {
      setIsDownloading(false);
    }
  };

  const today = new Date().toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-3xl w-full mx-auto px-4 py-8 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full mb-8"
      >
        {/* Certificate Section to be captured */}
        <div
          ref={certificateRef}
          className="relative overflow-hidden bg-[#0a0a0f] border-[12px] border-double border-cyber-blue p-8 md:p-12 text-center rounded-[2rem] shadow-[0_0_50px_rgba(0,242,255,0.2)]"
        >
          {/* Background Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 border-4 border-cyber-blue rounded-full" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 border-4 border-cyber-purple rounded-full" />
            <div className="grid grid-cols-12 gap-2 opacity-30 select-none">
              {Array.from({ length: 144 }).map((_, i) => (
                <span key={i} className="text-[8px] font-mono text-cyber-blue">
                  {Math.random() > 0.5 ? "0" : "1"}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-cyber-blue/10 rounded-full flex items-center justify-center border-4 border-cyber-blue/30 cyber-glow">
                <Award size={48} className="text-cyber-blue" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl font-display font-bold text-white tracking-widest uppercase">
                凱薩密碼挑戰賽 <span className="text-cyber-blue">挑戰結果</span>
              </h1>
              <div className="h-1 w-24 bg-cyber-blue mx-auto" />
              <p className="text-zinc-400 text-lg md:text-xl font-medium">
                恭喜完成基礎解碼挑戰！
              </p>
            </div>

            <div className="bg-black/40 border border-zinc-800 rounded-2xl p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-left">
                <div className="space-y-1">
                  <span className="text-zinc-500 text-xs uppercase tracking-widest flex items-center gap-1">
                    <ShieldCheck size={12} />
                    學生資訊
                  </span>
                  <div className="text-xl font-bold text-white">
                    {user.className} 班 {user.seatNumber} 號
                  </div>
                  <div className="text-2xl font-bold text-cyber-blue">{user.name}</div>
                </div>
                <div className="text-right space-y-1">
                  <span className="text-zinc-500 text-xs uppercase tracking-widest flex items-center gap-1 justify-end">
                    <Calendar size={12} />
                    挑戰日期
                  </span>
                  <div className="text-xl font-mono text-zinc-300">{today}</div>
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-800 flex flex-col items-center">
                <span className="text-zinc-500 text-sm mb-2 uppercase tracking-[0.3em]">解碼總分成績</span>
                <div className="text-7xl font-display font-bold text-cyber-blue text-glow">
                  {score} <span className="text-2xl text-zinc-600">pts</span>
                </div>
              </div>
            </div>

            <div className="pt-4 italic text-zinc-500 text-sm">
              "🎉 Congratulations! 恭喜完成凱薩密碼挑戰！You are a code breaker! 🕵️‍♀️"
            </div>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex-1 group relative flex items-center justify-center space-x-2 py-4 rounded-xl font-display font-bold bg-cyber-blue text-black hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
        >
          <Download size={20} className={isDownloading ? "animate-bounce" : ""} />
          <span>{isDownloading ? "正在產生圖片..." : "檔案下載 (PNG)"}</span>
        </button>
        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center space-x-2 py-4 rounded-xl font-display font-bold bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800 active:scale-95 transition-all"
        >
          <RotateCcw size={20} />
          <span>再玩一次</span>
        </button>
      </div>
    </div>
  );
}
