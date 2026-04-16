import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isX, setIsX] = useState(true);

  const winner = calculateWinner(board);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isX ? "X" : "O";
    setBoard(newBoard);
    setIsX(!isX);
  };

  return (
    <div className="app">
      <div className="game-card">
        <h1>Tic Tac Toe</h1>

        <h2 className="status">
          {winner
            ? `Winner: ${winner}`
            : `Turn: ${isX ? "X" : "O"}`}
        </h2>

        <div className="board">
          {board.map((cell, i) => (
            <button
              key={i}
              className={`cell ${cell}`}
              onClick={() => handleClick(i)}
            >
              {cell}
            </button>
          ))}
        </div>

        <button
          className="restart"
          onClick={() => setBoard(Array(9).fill(null))}
        >
          Restart Game
        </button>
      </div>
    </div>
  );
}

function calculateWinner(board) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let [a,b,c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export default App;