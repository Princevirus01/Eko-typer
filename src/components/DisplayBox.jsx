export default function DisplayBox({
  text,
  userInput,
  handleTyping,
  disabled
}) {
  return (
    <div className="card p-3 my-4">
      <p className="fs-5">
        {text.split("").map((char, i) => {
          let cls = "";
          if (i < userInput.length) {
            cls =
              userInput[i] === char
                ? "text-success"
                : "text-danger text-decoration-underline";
          }
          return (
            <span key={i} className={cls}>
              {char}
            </span>
          );
        })}
      </p>

      <textarea
        className="form-control mt-3"
        value={userInput}
        disabled={disabled}
        onChange={(e) => handleTyping(e.target.value)}
        rows={4}
        placeholder="Start typing here..."
        autoFocus
      />
    </div>
  );
}
