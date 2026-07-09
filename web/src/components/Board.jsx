export default function Board({ board, onCellClick, winnerLine, mySymbol, canPlay }) {
  const hintClass = mySymbol === "X" ? "hint-blue" : "hint-red";

  return (
    <div className="board-wrap">
      <div className="board">
        {board.map((value, index) => {
          const isWinCell = winnerLine?.includes(index);
          const symbolClass = value === "X" ? "x" : value === "O" ? "o" : "";
          const classes = [
            "cell",
            symbolClass,
            value ? "filled" : "",
            !canPlay || value ? "disabled" : hintClass,
            isWinCell ? "win-cell" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div key={index} className={classes} onClick={() => !value && canPlay && onCellClick(index)}>
              {value}
            </div>
          );
        })}
      </div>
    </div>
  );
}
