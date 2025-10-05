import { useState } from "react";
import "./App.css";

function Calc() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      
      const replaced = input
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/π/g, "Math.PI")
        .replace(/\^/g, "**")
        .replace(/e/g, "Math.E");

      const result = eval(replaced);
      setInput(result.toString());
    } catch (error) {
      setInput("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/", "sin(",
    "4", "5", "6", "*", "cos(",
    "1", "2", "3", "-", "tan(",
    "0", ".", "(", ")", "+",
    "sqrt(", "log(", "^", "π", "e",
  ];

  return (
    <div className="calc-container">
      <h2>Scientific Calculator</h2>

      <input
        type="text"
        value={input}
        readOnly
        className="calc-display"
        placeholder="0"
      />

      <div className="calc-buttons">
        {buttons.map((btn, index) => (
          <button key={index} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>

      <div className="calc-actions">
        <button onClick={handleClear}>C</button>
        <button onClick={handleBackspace}>⌫</button>
        <button onClick={handleCalculate}>=</button>
      </div>
    </div>
  );
}

export default Calc;
