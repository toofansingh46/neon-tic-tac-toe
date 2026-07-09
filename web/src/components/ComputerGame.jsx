import { useEffect, useState, useCallback, useRef } from "react";
import Board from "./Board.jsx";
import { checkWinner, isDraw, createEmptyBoard } from "../game/ticTacToe.js";
import { getComputerMove } from "../game/ai.js";

const HUMAN = "X";
const COMPUTER = "O";

const DIFFICULTY_LABELS = { easy: "Easy", medium: "Medium", hard: "Unbeatable" };

function StatusLine({ status, turn, winner }) {
  if (status === "finished") {
    if (winner === "DRAW") return <div className="status-line">It's a draw</div>;
    const humanWon = winner === HUMAN;
    const cls = winner === "X" ? "blue" : "red";
    return (
      <div className="status-line">
        <span className={cls}>{winner}</span> wins{humanWon ? " — you win!" : " — computer wins"}
      </div>
    );
  }
  const cls = turn === "X" ? "blue" : "red";
  const isYou = turn === HUMAN;
  return (
    <div className="status-line">
      <span className={cls}>{turn}</span>'s turn{isYou ? " (you)" : " (computer thinking…)"}
    </div>
  );
}

export default function ComputerGame({ playerName, difficulty, onLeave, feedback }) {
  const [board, setBoard] = useState(createEmptyBoard());
  const [turn, setTurn] = useState(HUMAN);
  const [status, setStatus] = useState("playing");
  const [winner, setWinner] = useState(null);
  const [winnerLine, setWinnerLine] = useState(null);
  const thinkingTimeout = useRef(null);

  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setTurn(HUMAN);
    setStatus("playing");
    setWinner(null);
    setWinnerLine(null);
  }, []);

  const applyMove = useCallback(
    (currentBoard, index, symbol) => {
      const nextBoard = [...currentBoard];
      nextBoard[index] = symbol;
      const { winner: lineWinner, line } = checkWinner(nextBoard);

      setBoard(nextBoard);
      feedback.tap(symbol);

      if (lineWinner) {
        setStatus("finished");
        setWinner(lineWinner);
        setWinnerLine(line);
        feedback.win();
      } else if (isDraw(nextBoard)) {
        setStatus("finished");
        setWinner("DRAW");
        feedback.draw();
      } else {
        setTurn(symbol === HUMAN ? COMPUTER : HUMAN);
      }
    },
    [feedback]
  );

  const handleCellClick = (index) => {
    if (status !== "playing" || turn !== HUMAN || board[index]) return;
    applyMove(board, index, HUMAN);
  };

  // Trigger the computer's move whenever it becomes its turn.
  useEffect(() => {
    if (status === "playing" && turn === COMPUTER) {
      thinkingTimeout.current = setTimeout(() => {
        const moveIndex = getComputerMove(board, difficulty, COMPUTER, HUMAN);
        if (moveIndex !== null && moveIndex !== undefined) {
          applyMove(board, moveIndex, COMPUTER);
        }
      }, 450); // brief pause so it feels like the computer is "thinking"
    }
    return () => clearTimeout(thinkingTimeout.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, status]);

  const canPlay = status === "playing" && turn === HUMAN;
  const difficultyLabel = DIFFICULTY_LABELS[difficulty] || "Easy";

  return (
    <>
      <div className="room-header">
        <span className="room-code">
          MODE <b>VS COMPUTER</b>
        </span>
        <span className="room-code">
          LEVEL: <b>{difficultyLabel}</b>
        </span>
      </div>

      <div className="scoreboard">
        <div className={`player-chip ${turn === "X" && status === "playing" ? "active-blue" : ""}`}>
          <div className="name">{playerName || "You"}</div>
          <div className="symbol cell x" style={{ background: "none", border: "none", padding: 0 }}>
            X
          </div>
        </div>
        <div className={`player-chip ${turn === "O" && status === "playing" ? "active-red" : ""}`}>
          <div className="name">Computer</div>
          <div className="symbol cell o" style={{ background: "none", border: "none", padding: 0 }}>
            O
          </div>
        </div>
      </div>

      <StatusLine status={status} turn={turn} winner={winner} />

      <Board
        board={board}
        onCellClick={handleCellClick}
        winnerLine={winnerLine}
        winnerSymbol={winner}
        mySymbol={HUMAN}
        canPlay={canPlay}
      />

      <div className="actions">
        {status === "finished" && (
          <button className="btn btn-blue" onClick={resetGame}>
            Play Again
          </button>
        )}
      </div>

      <button className="link-btn" onClick={onLeave}>
        Back to menu
      </button>
    </>
  );
}