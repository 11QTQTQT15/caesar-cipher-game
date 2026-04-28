import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Question } from "../types";
import { Eye, CheckCircle2, ChevronRight, HelpCircle, KeyRound } from "lucide-react";
import { cn } from "../lib/utils";
import confetti from "canvas-confetti";

interface GameProps {
  onComplete: (score: number) => void;
}

const CAESAR_QUESTIONS: Question[] = [
  {
    id: 1,
    type: "caesar",
    encoded: "IFMMP",
    answer: "HELLO",
    shift: 1,
    hint: "凱薩密碼：位移值 1 (向前推1個字母，例如 B 變成 A)",
  },
  {
    id: 2,
    type: "caesar",
    encoded: "BQQMF",
    answer: "APPLE",
    shift: 1,
    hint: "凱薩密碼：位移值 1",
  },
  {
    id: 3,
    type: "caesar",
    encoded: "FDW",
    answer: "CAT",
    shift: 3,
    hint: "凱薩密碼：位移值 3 (向前推3個字母，例如 D 變成 A)",
  },
  {
    id: 4,
    type: "caesar",
    encoded: "VFKRRO",
    answer: "SCHOOL",
    shift: 3,
    hint: "凱薩密碼：位移值 3",
  },
  {
    id: 5,
    type: "caesar",
    encoded: "GJTI",
    answer: "FISH",
    shift: 1,
    hint: "位移值 1：簡單的動物單字",
  },
  {
    id: 6,
    type: "caesar",
    encoded: "DKTF",
    answer: "BIRD",
    shift: 2,
    hint: "位移值 2：一種會飛的動物",
  },
  {
    id: 7,
    type: "caesar",
    encoded: "NLQJ",
    answer: "KING",
    shift: 3,
    hint: "位移值 3：撲克牌裡面的老 K 指的是？",
  },
  {
    id: 8,
    type: "caesar",
    encoded: "MZGZ",
    answer: "DATA",
    shift: 9,
    hint: "位移值 9：在電腦科學中非常重要的「數據」",
  },
  {
    id: 9,
    type: "caesar",
    encoded: "RTTS",
    answer: "MOON",
    shift: 5,
    hint: "位移值 5：晚上在天空看的到的星球",
  },
  {
    id: 10,
    type: "caesar",
    encoded: "SHJRY",
    answer: "LUCKY",
    shift: 7,
    hint: "位移值 7：祝你好運！",
  },
];

const ALL_QUESTIONS = CAESAR_QUESTIONS;

export default function Game({ onComplete }: GameProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [userAnswer, setUserAnswer] = React.useState("");
  const [showAnswer, setShowAnswer] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [isWrong, setIsWrong] = React.useState(false);

  const currentQuestion = ALL_QUESTIONS[currentIndex];

  const handleReveal = () => {
    setShowAnswer(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAnswer = userAnswer.trim().toUpperCase();
    
    if (cleanAnswer === currentQuestion.answer) {
      setScore((prev) => prev + 10); // 每題10分，共100分
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#00f2ff", "#7000ff", "#ffffff"],
      });
      goToNext();
    } else {
      setIsWrong(true);
      setTimeout(() => setIsWrong(false), 500);
    }
  };

  const goToNext = () => {
    if (currentIndex < ALL_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setUserAnswer("");
      setShowAnswer(false);
    } else {
      onComplete(score + (userAnswer.trim().toUpperCase() === currentQuestion.answer ? 10 : 0));
    }
  };

  return (
    <div className="max-w-2xl w-full mx-auto px-4 py-12">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-zinc-800 rounded-full mb-12 overflow-hidden">
        <motion.div
          className="h-full bg-cyber-blue shadow-[0_0_10px_rgba(0,242,255,0.5)]"
          initial={{ width: "0%" }}
          animate={{ width: `${((currentIndex + 1) / ALL_QUESTIONS.length) * 100}%` }}
        />
      </div>

      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="bg-cyber-dark/80 backdrop-blur-xl border border-cyber-pink/20 rounded-3xl p-8 cyber-glow-purple"
      >
        <div className="flex items-center justify-between mb-8">
          <span className="flex items-center space-x-2 text-cyber-pink font-display font-medium px-4 py-1.5 bg-cyber-pink/10 rounded-full border border-cyber-pink/20">
            <KeyRound size={16} />
            <span>凱薩密碼挑戰 {currentIndex + 1} / {ALL_QUESTIONS.length}</span>
          </span>
          <span className="text-zinc-500 font-display">累計得分: {score}</span>
        </div>

        <div className="text-center mb-10 space-y-6">
          <h3 className="text-zinc-400 font-medium">這是位移值為 {currentQuestion.shift} 的密文：</h3>
          <div className="py-8 px-4 bg-black/40 rounded-2xl border border-cyber-pink/20 flex justify-center items-center">
            <span className="text-4xl md:text-6xl font-mono tracking-widest text-cyber-pink animate-pulse">
              {currentQuestion.encoded}
            </span>
          </div>

          
          <AnimatePresence>
            {showAnswer ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-cyber-blue font-display text-2xl font-bold p-4 bg-cyber-blue/5 rounded-xl border border-cyber-blue/20"
              >
                正確答案是：{currentQuestion.answer}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center space-x-2 text-zinc-500 italic"
              >
                <HelpCircle size={16} />
                <span>提示：{currentQuestion.hint}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-cyber-blue transition-colors">
              <KeyRound size={20} />
            </div>
            <input
              type="text"
              required
              placeholder="輸入解碼後的英文單字 (大寫)"
              className={cn(
                "w-full bg-black/40 border rounded-2xl py-5 pl-12 pr-4 focus:outline-none transition-all placeholder:text-zinc-600 text-xl font-display uppercase tracking-widest",
                isWrong ? "border-red-500 animate-shake" : "border-zinc-800 focus:border-cyber-blue"
              )}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={showAnswer}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={handleReveal}
              disabled={showAnswer}
              className="flex items-center justify-center space-x-2 py-4 rounded-2xl font-display text-zinc-400 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors disabled:opacity-50"
            >
              <Eye size={20} />
              <span>揭曉答案</span>
            </button>
            <button
              type={showAnswer ? "button" : "submit"}
              onClick={showAnswer ? goToNext : undefined}
              className="flex items-center justify-center space-x-2 py-4 rounded-2xl font-display font-bold bg-cyber-blue text-black hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-cyber-blue/20"
            >
              {showAnswer ? (
                <>
                  <span>下一題</span>
                  <ChevronRight size={20} />
                </>
              ) : (
                <>
                  <CheckCircle2 size={20} />
                  <span>提交答案</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
