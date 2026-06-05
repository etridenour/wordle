import { useState } from "react";
import "./App.css";
import Word from "./Word";
import { getSecretWord } from "./word-list";

function App() {
  const [currentGuess, setCurrentGuess] = useState("");
  const [words, setWords] = useState<string[]>([]);
  const [done, setDone] = useState<string>("");
  const [secretWord, setSecretWord] = useState(getSecretWord);

  const onSubmit = () => {
    setWords([...words, currentGuess]);
    if (currentGuess === secretWord) {
      setDone("win");
    }
    if (words.length === 4 && currentGuess !== secretWord) {
      setDone("lose");
    }
    setCurrentGuess("");
  };

  const resetGame = () => {
    setWords([]);
    setDone("");
    setSecretWord(getSecretWord());
  };

  return (
    <>
      <input
        value={currentGuess}
        onChange={(e) => setCurrentGuess(e.target.value)}
      />
      <button onClick={onSubmit} disabled={currentGuess.length < 5}>
        Submit
      </button>

      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={"word-row"}>
          <span>{i + 1}</span>
          <Word key={i} word={words[i] || ""} secretWord={secretWord} />
        </div>
      ))}
      {done === "win" && <h1>You Win!!! 🎉</h1>}
      {done === "lose" && <h1>You Lose!! 🫠</h1>}
      {done === "lose" && (
        <h1>
          The word was <strong>{secretWord}</strong>
        </h1>
      )}
      {!!done && <button onClick={resetGame}>Replay</button>}
    </>
  );
}

export default App;
