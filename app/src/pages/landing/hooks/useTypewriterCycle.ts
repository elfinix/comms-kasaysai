import { useEffect, useState } from "react";

interface UseTypewriterCycleOptions {
  words: readonly string[];
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  holdMs?: number;
}

export function useTypewriterCycle({
  words,
  typeSpeedMs = 85,
  deleteSpeedMs = 50,
  holdMs = 1700,
}: UseTypewriterCycleOptions) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [phase, setPhase] = useState<"holding" | "deleting" | "typing">("holding");

  useEffect(() => {
    setWordIndex(0);
    setText(words[0] ?? "");
    setPhase("holding");
  }, [words]);

  useEffect(() => {
    if (words.length <= 1) return;

    const currentWord = words[wordIndex % words.length] ?? "";

    if (phase === "holding") {
      const timer = window.setTimeout(() => setPhase("deleting"), holdMs);
      return () => window.clearTimeout(timer);
    }

    if (phase === "deleting") {
      if (text.length === 0) {
        setWordIndex((prev) => (prev + 1) % words.length);
        setPhase("typing");
        return;
      }
      const timer = window.setTimeout(() => {
        setText((prev) => prev.slice(0, -1));
      }, deleteSpeedMs);
      return () => window.clearTimeout(timer);
    }

    if (text.length < currentWord.length) {
      const timer = window.setTimeout(() => {
        setText(currentWord.slice(0, text.length + 1));
      }, typeSpeedMs);
      return () => window.clearTimeout(timer);
    }

    setPhase("holding");
  }, [words, wordIndex, text, phase, typeSpeedMs, deleteSpeedMs, holdMs]);

  return { text, wordIndex };
}
