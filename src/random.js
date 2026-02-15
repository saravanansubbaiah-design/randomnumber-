import { useState } from "react";
import "./random.css";

function Random() {

  const [randomNumber, setRandomNumber] = useState(null);

  const generateNumber = () => {
    const number = Math.floor(Math.random() * 10) + 1;
    setRandomNumber(number);
  };

  return (
    <div className="container">
      <h1 className="title">Your Lucky Number for Today</h1>

      <button className="btn" onClick={generateNumber}>
        Generate Lucky Number
      </button>

      {randomNumber !== null && (
        <h2 className="number">
          🎉 Lucky Number: {randomNumber}
        </h2>
      )}
    </div>
  );
}

export default Random;