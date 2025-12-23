export default function TestStats({ time, userInput, mistakes, theme }) {
  const words = userInput.trim().split(/\s+/).filter(Boolean).length;
  const wpm = Math.round(words / (time / 60) || 0);
  const accuracy = Math.round(((userInput.length - mistakes) / userInput.length) * 100 || 0);

  return (
    <div className={`d-flex justify-content-between p-3 rounded mt-3 ${theme === 'dark' ? 'bg-secondary text-light' : 'bg-light text-dark'}`}>
      <span><strong>Time:</strong> {time}s</span>
      <span><strong>WPM:</strong> {wpm}</span>
      <span><strong>Accuracy:</strong> {accuracy}%</span>
    </div>
  );
}
