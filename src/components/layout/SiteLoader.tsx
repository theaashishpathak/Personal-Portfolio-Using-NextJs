"use client";

import { useEffect, useState } from "react";

const commands = [
  "> Initializing Portfolio...",
  "> Loading Components...",
  "> Preparing UI...",
  "> Starting Server...",
  "> Here You Go!!"
];

export default function SiteLoader({ onComplete }: { onComplete: () => void }) {
  const [visibleCommands, setVisibleCommands] = useState<string[]>([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      if (index < commands.length) {
        setVisibleCommands((prev) => [...prev, commands[index]]);
        index++;
      } else {
        clearInterval(interval);

        setTimeout(() => {
          onComplete();
        }, 600);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-white dark:bg-zinc-950
        transition-all duration-500
      "
    >
      <div
        className="
          w-[90%] max-w-3xl
          rounded-xl border
          border-zinc-300 dark:border-zinc-800
          bg-zinc-100 dark:bg-zinc-900
          shadow-2xl overflow-hidden
        "
      >
        {/* Terminal Header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-300 dark:border-zinc-800">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />

          <span className="ml-4 text-xs text-zinc-600 dark:text-zinc-400">
            aashish@portfolio:~
          </span>
        </div>

        {/* Terminal Body */}
        <div className="p-6 font-mono min-h-[300px]">
          {visibleCommands.map((cmd, index) => (
            <div
              key={index}
              className="mb-3 text-green-600 dark:text-green-400 text-sm md:text-base"
            >
              {cmd}
            </div>
          ))}

          <div className="flex items-center text-green-600 dark:text-green-400">
            <span>$</span>
            <span className="ml-2 w-3 h-5 bg-green-500 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
