import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export default function GameBoard({
  onSelectSquare,
  board,
  //turns /*activePlayerSymbol*/,
}) {
  /*let gameBoard = initialGameBoard;
  for (const turn of turns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }
  //const [gameBoard, setGameBoard] = useState(initialGameBoard);

  /*function handleSelectSquare(rowIndex, colIndex) {
    setGameBoard((prevGameBoard) => {
      const updatedBoard = [
        ...prevGameBoard.map((innerArray) => [...innerArray]),
      ];
      updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
      //prevGameBoard[rowIndex][colIndex] = "X"; se necesita crear un array nuevo que se actualice en memoria
      return updatedBoard;
    });

    onSelectSquare();
  }*/

  return (
    <ol id="game-board">
      {
        //initialGameBoard.map((row, rowIndex) => (
        //gameBoard
        board.map((row, rowIndex) => (
          <li key={rowIndex}>
            <ol>
              {row.map((playerSymbol, colIndex) => (
                <li key={colIndex}>
                  <button
                    onClick={
                      () =>
                        onSelectSquare(
                          rowIndex,
                          colIndex,
                        ) /*() => handleSelectSquare(rowIndex, colIndex)*/
                    }
                    disabled={playerSymbol !== null}
                  >
                    {playerSymbol}
                  </button>
                </li>
              ))}
            </ol>
          </li>
        ))
      }
    </ol>
  );
}
