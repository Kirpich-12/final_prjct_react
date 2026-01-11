import React from "react";

export default function Controls({ score, gameOver, restart }) {
  return (
    <div>
      <p>Score: {score}</p>
      {gameOver && <button onClick={restart}>Restart</button>}
    </div>
  );
}
