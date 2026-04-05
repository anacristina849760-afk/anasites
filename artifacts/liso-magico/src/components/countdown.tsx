import { useState, useEffect } from "react";

export function Countdown() {
  // Start with 24 hours
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const pad = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="flex items-center gap-2 text-2xl font-bold font-mono">
      <div className="bg-white/20 px-3 py-2 rounded-md min-w-[3rem] text-center">{pad(hours)}</div>
      <span>:</span>
      <div className="bg-white/20 px-3 py-2 rounded-md min-w-[3rem] text-center">{pad(minutes)}</div>
      <span>:</span>
      <div className="bg-white/20 px-3 py-2 rounded-md min-w-[3rem] text-center">{pad(seconds)}</div>
    </div>
  );
}
