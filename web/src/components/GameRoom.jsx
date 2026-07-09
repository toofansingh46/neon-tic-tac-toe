import Board from "./Board.jsx";

function StatusLine({ state, mySymbol }) {
  if (state.status === "waiting") {
    return <div className="status-line">Waiting for an opponent to join…</div>;
  }
  if (state.status === "finished") {
    if (state.winner === "DRAW") return <div className="status-line">It's a draw</div>;
    const won = state.winner === mySymbol;
    const cls = state.winner === "X" ? "blue" : "red";
    return (
      <div className="status-line">
        <span className={cls}>{state.winner}</span> wins{won ? " — that's you!" : ""}
      </div>
    );
  }
  const cls = state.turn === "X" ? "blue" : "red";
  const isYou = state.turn === mySymbol;
  return (
    <div className="status-line">
      <span className={cls}>{state.turn}</span>'s turn{isYou ? " (you)" : ""}
    </div>
  );
}

export default function GameRoom({ roomId, mySymbol, state, onMove, onRematch, onLeave, opponentLeft }) {
  const canPlay = state.status === "playing" && state.turn === mySymbol;

  return (
    <>
      <div className="room-header">
        <span className="room-code">
          ROOM <b>{roomId}</b>
        </span>
        <span className="room-code">
          YOU: <b>{mySymbol}</b>
        </span>
      </div>

      <div className="scoreboard">
        {state.players.map((p) => (
          <div
            key={p.symbol}
            className={`player-chip ${state.turn === p.symbol && state.status === "playing" ? `active-${p.symbol === "X" ? "blue" : "red"}` : ""}`}
          >
            <div className="name">{p.name}</div>
            <div className={`symbol ${p.symbol === "X" ? "cell x" : "cell o"}`} style={{ background: "none", border: "none", padding: 0 }}>
              {p.symbol}
            </div>
          </div>
        ))}
      </div>

      <StatusLine state={state} mySymbol={mySymbol} />

      {opponentLeft && <div className="error-text">Your opponent disconnected. Waiting for a new challenger…</div>}

      <Board
        board={state.board}
        onCellClick={(i) => onMove(i)}
        winnerLine={state.winnerLine}
        winnerSymbol={state.winner}
        mySymbol={mySymbol}
        canPlay={canPlay}
      />
      <div className="actions">
        {state.status === "finished" && (
          <button className="btn btn-blue" onClick={onRematch}>
            Rematch
          </button>
        )}
      </div>

      <button className="link-btn" onClick={onLeave}>
        Leave room
      </button>
    </>
  );
}
