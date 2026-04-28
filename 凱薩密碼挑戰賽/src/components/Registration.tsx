import * as React from "react";
import { motion } from "motion/react";
import { UserInfo } from "../types";
import { User, Hash, GraduationCap, ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";

interface RegistrationProps {
  onComplete: (user: UserInfo) => void;
}

export default function Registration({ onComplete }: RegistrationProps) {
  const [formData, setFormData] = React.useState<UserInfo>({
    className: "",
    seatNumber: "",
    name: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.className && formData.seatNumber && formData.name) {
      onComplete(formData);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md w-full mx-auto p-8 rounded-3xl bg-cyber-dark/80 backdrop-blur-xl border border-cyber-blue/20 cyber-glow"
    >
      <div className="text-center mb-10">
        <h2 className="text-4xl font-display font-bold text-cyber-blue tracking-tight mb-2 text-glow">
          身份認證
        </h2>
        <p className="text-zinc-400">請輸入個人資料以進入凱薩密碼挑戰賽</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-cyber-blue transition-colors">
              <GraduationCap size={20} />
            </div>
            <input
              type="text"
              required
              placeholder="班級 (例如: 901)"
              className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue/50 transition-all placeholder:text-zinc-600"
              value={formData.className}
              onChange={(e) => setFormData({ ...formData, className: e.target.value })}
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-cyber-blue transition-colors">
              <Hash size={20} />
            </div>
            <input
              type="text"
              required
              placeholder="座號 (例如: 01)"
              className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue/50 transition-all placeholder:text-zinc-600"
              value={formData.seatNumber}
              onChange={(e) => setFormData({ ...formData, seatNumber: e.target.value })}
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-cyber-blue transition-colors">
              <User size={20} />
            </div>
            <input
              type="text"
              required
              placeholder="姓名 (例如: 張花花)"
              className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue/50 transition-all placeholder:text-zinc-600"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!formData.className || !formData.seatNumber || !formData.name}
          className={cn(
            "w-full group relative flex items-center justify-center space-x-2 py-4 rounded-2xl font-display font-bold text-lg transition-all overflow-hidden",
            formData.className && formData.seatNumber && formData.name
              ? "bg-cyber-blue text-black hover:scale-[1.02] active:scale-95"
              : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
          )}
        >
          <span className="relative z-10">開始挑戰</span>
          <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </motion.div>
  );
}
