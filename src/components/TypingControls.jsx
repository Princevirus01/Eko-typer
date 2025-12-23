export default function TypingControls({ wpm, accuracy, time }) {
  const formatTime = (t) =>
    `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

  return (
    <>
      {/* Desktop */}
      <div className="d-none d-md-flex justify-content-between mb-2">
        <div><strong>WPM:</strong> {wpm}</div>
        <div>
          <strong>Accuracy:</strong>{" "}
          <span className="text-danger">{accuracy}%</span>
        </div>
        <div>
          <strong>Time:</strong>{" "}
          <span className="text-warning">{formatTime(time)}</span>
        </div>
      </div>

      {/* Mobile */}
      <div className="d-flex d-md-none justify-content-between mb-2">
        <span>WPM: {wpm}</span>
        <span className="text-danger">{accuracy}%</span>
        <span className="text-warning">{formatTime(time)}</span>
      </div>
    </>
  );
}
