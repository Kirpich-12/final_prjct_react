import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Register() {
  const { register } = useContext(AuthContext);
  const [u,p] = [useState(""), useState("")];

  return (
    <div>
      <input placeholder="Username" onChange={e=>u[1](e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>p[1](e.target.value)} />
      <button onClick={()=>register(u[0],p[0])}>Create</button>
    </div>
  );
}
