import React from "react";
import Cell from "./Cell";

export default function Board({ board, piece }) {
  const display = board.map(r => [...r]);
  piece.shape.forEach((row,y) =>
    row.forEach((v,x)=>{
      if(v && display[piece.y+y] && display[piece.y+y][piece.x+x] !== undefined)
        display[piece.y+y][piece.x+x] = 2;
    })
  );

  return (
    <div className="board">
      {display.map((row,i) =>
        row.map((cell,j) => <Cell key={i+"-"+j} value={cell} />)
      )}
    </div>
  );
}
