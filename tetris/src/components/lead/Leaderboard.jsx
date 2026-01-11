import React from "react";
import { getUsers } from "../../utils/storage";

export default function Leaderboard() {
  const users = getUsers()
    .sort((a,b)=>b.score-a.score)
    .slice(0,10);

  return (
    <div>
      <h3>Leaderboard</h3>
      {users.map((u,i)=>(
        <div key={i}>{u.username}: {u.score}</div>
      ))}
    </div>
  );
}
