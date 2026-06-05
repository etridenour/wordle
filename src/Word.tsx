import { useState } from "react";

interface WordProps {
  word: string;
  secretWord: string;
}

const Word = ({ word, secretWord }: WordProps) => {
  const [secretWordCopy, setSecretWordCopy] = useState(secretWord);

  const getLetterClass = (i: number) => {
    const letter = word[i];
    let className = "letter-container ";
    if (letter === secretWord[i]) {
      className += "green";
    } else if (secretWordCopy.includes(letter)) {
      className += "yellow";
      const index = secretWordCopy.indexOf(letter);
      setSecretWordCopy(secretWordCopy.slice(index, 1));
    } else {
      className += "red";
    }

    return className;
  };

  return (
    <div className={"word-container"}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={getLetterClass(i)}>
          {word[i] || ""}
        </div>
      ))}
    </div>
  );
};

export default Word;
