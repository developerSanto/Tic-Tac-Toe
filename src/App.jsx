/* 
Game 
   >> Board
       >> Square
   >> History -- To be develop later   


*/
import { useState } from "react";
import "./App.css";
function Square({ value, onSquareClick }) {
  // const [value, setValue] = useState(null); //NOt necessary to manage the state individually.  To manage the square value in a one place. Lets manage the state value in lifting up in there parent components.

  return (
    <button
      className="bg-green-300 border border-gray-700 h-14 w-14 m-1 leading-9 text-lg text-red-900 font-bold"
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXinNext] = useState(true);

  const winner = calculateWinner(squares);
  let status;
  const isBoardEmpty = squares.every((square) => square === null);

  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isBoardEmpty) {
    status = "Start the game";
  } else {
    status = "Next Player:" + " " + (xIsNext ? "X" : "O");
  }

  function handleClick(i) {
    // squares[0] = "X";
    // setSquares(squares);// same object die baki state update korar jonno react re-render korbe na
    // setSquares([...squares]);// jodi amra object,array nie kaj kori- protibar state change korar somoy hyto notun object,array create kore nite hobe na hoy agger obj/arry er ekta clone(destructure) create kore nite hobe. clone kora obj/array tau ekta notun obj hisebe kaj korbe.
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const newSquares = squares.slice();
    // newSquares[i] = "X"; // removing hard code
    if (xIsNext) {
      newSquares[i] = "X";
    } else {
      newSquares[i] = "O";
    }
    setSquares(newSquares);
    setXinNext(!xIsNext);
  }
  return (
    <>
      <div className="font-bold text-[20px] text-purple-600">{status}</div>

      <div className="flex">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>

      <div className="flex">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>

      <div className="flex">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

export default function Game() {
  return (
    <>
      <div className="flex justify-center  bg-blue-600 m-4 p-4 ">
        <h1 className="font-medium text-2xl text-white ">Tic-Tac-Toe</h1>
      </div>
      <div className="flex justify-center mt-4">
        <div className="bg-slate-200 w-max p-4 border rounded-2xl border-purple-900">
          <Board />
        </div>
      </div>
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6], // Diagonal top -right to bottom- left
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
