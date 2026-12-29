import { useState } from "react";

const Counter2 = () => {
  const [word, setWord] = useState("");
  return (
    <div>
      {word}
      <button onClick={() => setWord(word.concat("a"))}>Add AAAA</button>
    </div>
  );
};

export default Counter2;
