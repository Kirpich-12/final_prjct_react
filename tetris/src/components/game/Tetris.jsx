import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { createBoard, randomPiece, collide, merge, rotate, clearLines } from "../../utils/tetrisLogic";
import Board from "./Board";
import Controls from "./Controls";

export default function Tetris() {
  const { updateScore } = useContext(AuthContext);
  const [board, setBoard] = useState(createBoard());
  const [piece, setPiece] = useState(randomPiece());
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const interval = setInterval(drop, 500);
    return () => clearInterval(interval);
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const drop = () => {
  if (gameOver) return;
  const newPiece = { ...piece, y: piece.y + 1 };
  if (!collide(board, newPiece)) {
    setPiece(newPiece);
  } else {
    const merged = merge(board, piece);
    const { board: cleared, cleared: lines } = clearLines(merged);

    if (lines) {
      let points = 0;
      switch(lines) {
        case 1: points = 100; break;
        case 2: points = 300; break;
        case 3: points = 500; break;
        case 4: points = 1200; break;
        default: points = lines * 100;
      }
      setScore(s => s + points);
    }

    if (collide(cleared, randomPiece())) {
      setGameOver(true);
      updateScore(score);
    }

    setBoard(cleared);
    setPiece(randomPiece());
  }
};


  const handleKey = e => {
    if (gameOver) return;
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowUp") rotatePiece();
    if (e.key === "ArrowDown") drop();
  };

  const move = dir => {
    const newPiece = { ...piece, x: piece.x + dir };
    if (!collide(board, newPiece)) setPiece(newPiece);
  };

  const rotatePiece = () => {
    const rotated = rotate(piece.shape);
    const newPiece = { ...piece, shape: rotated };
    if (!collide(board, newPiece)) setPiece(newPiece);
  };

  const restart = () => {
    setBoard(createBoard());
    setPiece(randomPiece());
    setScore(0);
    setGameOver(false);
  };

  return (
    <div>
      <Board board={board} piece={piece} />
      <Controls score={score} gameOver={gameOver} restart={restart} />
    </div>
  );
}
