import React from "react";
import Btn from "./Btn";

export default function Button({ StillRunning, SetRunner, Restart }) {
  if (StillRunning) {
    
    return (
      <>
        <Btn onClick={() => SetRunner(false)} Name="⏸️" />
        <Btn onClick={Restart} Name="🔁" />
      </>
    );
  } else 
    return (
      <>
        <Btn onClick={() => SetRunner(true)} Name="▶️" />
        <Btn onClick={Restart} Name="🔁" />
      </>
    );
  }

