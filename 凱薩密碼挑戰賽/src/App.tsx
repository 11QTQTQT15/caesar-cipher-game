/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import Registration from "./components/Registration";
import Game from "./components/Game";
import Result from "./components/Result";
import { GameStage, UserInfo } from "./types";
import { Shield, Sparkles } from "lucide-react";

export default function App() {
  const [stage, setStage] = React.useState<GameStage>("registration");
  const [user, setUser] = React.useState<UserInfo | null>(null);
  const [score, setScore] = React.useState(0);

  const handleStartGame = (userInfo: UserInfo) => {
    setUser(userInfo);
    setStage("game");
  };

  const handleGameComplete = (finalScore: number) => {
    setScore(finalScore);
    setStage("result");
  };

  const handleReset = () => {
    setStage("registration");
    setUser(null);
    setScore(0);
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center py-12 px-4 selection:bg-cyber-blue selection:text-black">
      {/* Background Decorative Patterns */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-cyber-bg">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#00f2ff15,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,#7000ff10,transparent_50%)]" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", 
            backgroundSize: "32px 32px" 
          }} 
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center relative"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="p-2 bg-cyber-blue/10 rounded-lg border border-cyber-blue/20">
            <Shield className="text-cyber-blue" />
          </div>
          <h1 className="text-2xl md:text-3xl font-display font-bold tracking-[0.2em] text-white uppercase">
            凱薩密碼 <span className="text-cyber-blue">解碼任務</span>
          </h1>
          <Sparkles className="text-cyber-purple animate-pulse" size={20} />
        </div>
      </motion.header>

      <main className="w-full max-w-4xl relative z-10 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {stage === "registration" && (
            <Registration key="reg" onComplete={handleStartGame} />
          )}
          {stage === "game" && (
            <Game key="game" onComplete={handleGameComplete} />
          )}
          {stage === "result" && user && (
            <Result key="res" user={user} score={score} onReset={handleReset} />
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Copyright */}
      <footer className="mt-12 text-zinc-600 text-xs font-mono uppercase tracking-[0.2em]">
        © 2024 Cipher Research Institute // Secure Access Enabled
      </footer>
    </div>
  );
}
