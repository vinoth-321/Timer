import React from "react";

export default function Btn({ onClick, Name }) {
  return (
    <button onClick={onClick}>
      {Name}
    </button>
  );
}
