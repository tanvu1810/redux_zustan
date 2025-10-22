import { useState } from "react";
import { create } from "zustand";

interface NameStore {
  name: string;
  updateName: (value: string) => void;
}

const useNameStore = create<NameStore>((set) => ({
  name: "",
  updateName: (value) => set({ name: value }),
}));

export const App = () => {
  const { name, updateName } = useNameStore();

  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    updateName(inputValue.trim());
    setInputValue("");
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-500/20 via-sky-500/30 to-emerald-400/30 backdrop-blur-xl">
        <div
          className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-[0_8px_32px_rgba(31,38,135,0.37)] p-6
                 opacity-0 motion-safe:animate-[fadeIn_.6s_ease-out_.05s_forwards]"
        >
          <h1
            className="text-2xl font-semibold text-center text-white drop-shadow-sm mb-4
                   opacity-0 motion-safe:animate-[fadeIn_.6s_ease-out_.15s_forwards]"
          >
            Glassmorphism Demo ✨
          </h1>

          <div className="flex flex-col gap-3 opacity-0 motion-safe:animate-[fadeIn_.6s_ease-out_.25s_forwards]">
            <input
              placeholder="Enter name here"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/20 text-white placeholder:text-white/60
                     border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300/50
                     backdrop-blur-sm transition-all
                     hover:bg-white/25 hover:border-white/40"
            />

            <button
              onClick={handleSubmit}
              className="px-4 py-2.5 rounded-xl font-semibold text-white
                     bg-linear-to-r from-cyan-400 to-blue-500
                     [bg-size:200%_100%] bg-left
                     hover:bg-right transition-all duration-300
                     shadow-lg shadow-cyan-500/30
                     active:scale-[0.98]
                     focus:outline-none focus:ring-2 focus:ring-cyan-300/50
                     motion-safe:hover:animate-[floatUp_1.2s_ease-in-out_infinite]"
            >
              Submit
            </button>

            <p
              className="mt-4 text-lg text-center text-white
                     opacity-0 motion-safe:animate-[fadeIn_.6s_ease-out_.35s_forwards]"
            >
              Name:{" "}
              <span
                className={`font-semibold ${
                  name ? "text-black" : "text-black/70"
                }`}
              >
                {name || "— empty —"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
