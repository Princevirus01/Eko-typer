export default function Controls({
  difficulty,
  setDifficulty,
  restart,
  stopTest,
  isRunning,
  mode,
  setMode,
  theme,
  setTheme,
}) {
  return (
    <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
      {/* Difficulty */}
      <select
        className="form-select form-select-sm w-auto"
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      {/* Restart */}
      <button className="btn btn-sm btn-primary" onClick={restart}>
        Restart
      </button>

      {/* Stop */}
      {isRunning && (
        <button className="btn btn-sm btn-danger" onClick={stopTest}>
          Stop
        </button>
      )}

      {/* Right-side controls */}
      <div className="ms-md-auto d-flex align-items-center gap-2">
        {/* Timer Mode */}
        <select
          className="form-select form-select-sm"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="timed">Timed (60s)</option>
          <option value="passage">Passage</option>
        </select>

        {/* Background Mode */}
        <button
          className={`btn btn-sm px-2 d-flex align-items-center justify-content-center ${
            theme === "dark" ? "btn-light" : "btn-dark"
          }`}
          style={{ height: "31px", minWidth: "44px" }}
          onClick={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
          title="Toggle background"
        >
          {theme === "dark" ? "☀" : "🌙"}
        </button>
      </div>
    </div>
  );
}
