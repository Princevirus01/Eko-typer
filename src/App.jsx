import { useState, useRef, useEffect } from "react";
import Header from "./components/Header";
import Controls from "./components/Controls";
import DisplayBox from "./components/DisplayBox";
import TypingControls from "./components/TypingControls";
import ResultsModal from "./components/ResultsModal";
import ConfettiCelebration from "./components/ConfettiCelebration";
import { passages } from "./data/passages";

export default function App() {
  const [difficulty, setDifficulty] = useState("easy");
  const [mode, setMode] = useState("timed");
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [text, setText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [time, setTime] = useState(60);
  const [mistakes, setMistakes] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [bestScore, setBestScore] = useState(
    Number(localStorage.getItem("bestWPM")) || null
  );
  const [fireConfetti, setFireConfetti] = useState(false);

  const intervalRef = useRef(null);
  const startedRef = useRef(false);

  /* ---------- THEME ---------- */
  useEffect(() => {
    document.body.className =
      theme === "dark" ? "bg-dark text-light" : "bg-light text-dark";
    localStorage.setItem("theme", theme);
  }, [theme]);

  /* ---------- TIMER ---------- */
  const startTimer = () => {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (mode === "timed") {
          if (prev <= 1) {
            stopTest();
            return 0;
          }
          return prev - 1;
        }
        return prev + 1; // passage mode counts up
      });
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  /* ---------- LOAD PASSAGE ---------- */
  const loadPassage = () => {
    const list = passages[difficulty];
    setText(list[Math.floor(Math.random() * list.length)]);
    setUserInput("");
    setMistakes(0);
    setTime(mode === "timed" ? 60 : 0);
    setShowResults(false);
    startedRef.current = false;
    stopTimer();
  };

  useEffect(loadPassage, [difficulty, mode]);

  /* ---------- TYPING ---------- */
  const handleTyping = (value) => {
    if (showResults) return;
    if (value.length > text.length) return;

    if (!startedRef.current && value.length === 1) {
      startedRef.current = true;
      startTimer();
    }

    const index = value.length - 1;
    if (index >= 0 && value[index] !== text[index]) {
      setMistakes((m) => m + 1);
    }

    setUserInput(value);

    if (mode === "passage" && value === text) {
      stopTest();
    }
  };

  /* ---------- STATS ---------- */
  const getStats = () => {
    const words = userInput.trim().split(/\s+/).filter(Boolean).length;
    const minutes = mode === "timed" ? (60 - time) / 60 : time / 60;

    const wpm = Math.round(words / (minutes || 1));
    const accuracy = Math.round(
      ((userInput.length - mistakes) / userInput.length) * 100 || 0
    );

    return { wpm, accuracy };
  };

  /* ---------- STOP TEST ---------- */
  const stopTest = () => {
    stopTimer();
    const { wpm } = getStats();

    if (!bestScore) {
      localStorage.setItem("bestWPM", wpm);
      setBestScore(wpm);
    } else if (wpm > bestScore) {
      localStorage.setItem("bestWPM", wpm);
      setBestScore(wpm);
      setFireConfetti(true);
      setTimeout(() => setFireConfetti(false), 4000);
    }

    setShowResults(true);
  };

  return (
    <div className="container py-4">
      {fireConfetti && <ConfettiCelebration />}

      <Header bestScore={bestScore} />

      {/* Unified Control Row */}
      <Controls
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        restart={loadPassage}
        stopTest={stopTest}
        isRunning={!!intervalRef.current}
        mode={mode}
        setMode={setMode}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Stats only */}
      <TypingControls
        wpm={getStats().wpm}
        accuracy={getStats().accuracy}
        time={time}
      />

      <DisplayBox
        text={text}
        userInput={userInput}
        handleTyping={handleTyping}
        disabled={showResults}
      />

      <ResultsModal
        show={showResults}
        onClose={() => setShowResults(false)}
        stats={getStats()}
        userInput={userInput}
        mistakes={mistakes}
        bestScore={bestScore}
      />
    </div>
  );
}
