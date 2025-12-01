import { useEffect, useState } from "react";
import "./TypingText.scss";

function TypingText({ text, speed = 60 }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text[index]);
      index++;

      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <h1 className="typing">{displayed}</h1>;
}

export default TypingText;
