// Maps each of the 8 possible winning lines to x1,y1,x2,y2 coordinates
// on a 0-100 percentage grid, so the line scales with any board size.
const WIN_LINE_COORDS = {
  "0,1,2": [16.67, 16.67, 83.33, 16.67], // top row
  "3,4,5": [16.67, 50, 83.33, 50], // middle row
  "6,7,8": [16.67, 83.33, 83.33, 83.33], // bottom row
  "0,3,6": [16.67, 16.67, 16.67, 83.33], // left column
  "1,4,7": [50, 16.67, 50, 83.33], // middle column
  "2,5,8": [83.33, 16.67, 83.33, 83.33], // right column
  "0,4,8": [16.67, 16.67, 83.33, 83.33], // diagonal top-left to bottom-right
  "2,4,6": [83.33, 16.67, 16.67, 83.33], // diagonal top-right to bottom-left
};

export default function Board({ board, onCellClick, winnerLine, winnerSymbol, mySymbol, canPlay }) {
  const hintClass = mySymbol === "X" ? "hint-blue" : "hint-red";
  const coords = winnerLine ? WIN_LINE_COORDS[winnerLine.join(",")] : null;
  const lineColorClass = winnerSymbol === "X" ? "blue" : "red";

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

        {coords && (
          <svg className="win-line-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line
              x1={coords[0]}
              y1={coords[1]}
              x2={coords[2]}
              y2={coords[3]}
              pathLength="1"
              className={`win-line-path ${lineColorClass}`}
            />
          </svg>
        )}
      </div>
    </div>
  );
}