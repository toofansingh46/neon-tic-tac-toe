import { useEffect, useState, useCallback, useRef } from "react";
import { socket } from "./socket.js";
import Home from "./components/Home.jsx";
import GameRoom from "./components/GameRoom.jsx";
import ComputerGame from "./components/ComputerGame.jsx";
import Footer from "./components/Footer.jsx";
import Background from "./components/Background.jsx";
import Splash from "./components/Splash.jsx";
import { useSettings } from "./hooks/useSettings.js";
import { useFeedback } from "./hooks/useFeedback.js";

export default function App() {
  const [roomId, setRoomId] = useState(null);
  const [mySymbol, setMySymbol] = useState(null);
  const [state, setState] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [opponentLeft, setOpponentLeft] = useState(false);
  const [computerGame, setComputerGame] = useState(null); // { playerName, difficulty } | null
  const [showSplash, setShowSplash] = useState(true);
  const { soundEnabled, vibrationEnabled, toggleSound, toggleVibration } = useSettings();
  const feedback = useFeedback(soundEnabled, vibrationEnabled);
  const prevOnlineStateRef = useRef(null);

  useEffect(() => {
    function handleUpdate(newState) {
      const prev = prevOnlineStateRef.current;
      if (prev) {
        // A cell went from empty to filled somewhere - that's a move just played.
        const movedIndex = newState.board.findIndex((v, i) => v && !prev.board[i]);
        if (movedIndex !== -1) {
          feedback.tap(newState.board[movedIndex]);
        }
        // The game just ended this update (wasn't finished before, is now).
        if (prev.status !== "finished" && newState.status === "finished") {
          if (newState.winner === "DRAW") feedback.draw();
          else feedback.win();
        }
      }
      prevOnlineStateRef.current = newState;
      setState(newState);
      setOpponentLeft(false);
    }
    function handleOpponentLeft() {
      setOpponentLeft(true);
    }

    socket.on("room:update", handleUpdate);
    socket.on("room:opponent-left", handleOpponentLeft);

    return () => {
      socket.off("room:update", handleUpdate);
      socket.off("room:opponent-left", handleOpponentLeft);
    };
  }, [feedback]);

  const handleCreate = useCallback((name) => {
    setError("");
    setLoading(true);
    if (!socket.connected) socket.connect();
    socket.emit("room:create", { name }, (res) => {
      setLoading(false);
      if (!res?.ok) return setError(res?.error || "Could not create room.");
      setRoomId(res.roomId);
      setMySymbol(res.symbol);
      setState(res.state);
    });
  }, []);

  const handleJoin = useCallback((name, joinRoomId) => {
    setError("");
    setLoading(true);
    if (!socket.connected) socket.connect();
    socket.emit("room:join", { name, roomId: joinRoomId }, (res) => {
      setLoading(false);
      if (!res?.ok) return setError(res?.error || "Could not join room.");
      setRoomId(res.roomId);
      setMySymbol(res.symbol);
      setState(res.state);
    });
  }, []);

  const handleMove = useCallback(
    (index) => {
      socket.emit("game:move", { roomId, index });
    },
    [roomId]
  );

  const handleRematch = useCallback(() => {
    socket.emit("game:rematch", { roomId });
  }, [roomId]);

  const handleLeave = useCallback(() => {
    socket.disconnect();
    setRoomId(null);
    setMySymbol(null);
    setState(null);
    setError("");
    setOpponentLeft(false);
    prevOnlineStateRef.current = null;
  }, []);

  const handlePlayComputer = useCallback((name, difficulty) => {
    setComputerGame({ playerName: name.trim() || "You", difficulty });
  }, []);

  const handleLeaveComputer = useCallback(() => {
    setComputerGame(null);
  }, []);

  return (
    <div className="app-shell">
      <Background intense={showSplash} />

      <div className="app-content">
        {showSplash ? (
          <Splash onEnter={() => setShowSplash(false)} />
        ) : (
          <>
            <h1 className="brand">
              <span className="blue">Neon</span> Tic <span className="red">Tac</span> Toe
            </h1>
            <p className="subtitle">Real-time multiplayer · MERN + Socket.IO</p>

            {computerGame ? (
              <ComputerGame
                playerName={computerGame.playerName}
                difficulty={computerGame.difficulty}
                onLeave={handleLeaveComputer}
                feedback={feedback}
              />
            ) : !roomId || !state ? (
              <Home
                onCreate={handleCreate}
                onJoin={handleJoin}
                onPlayComputer={handlePlayComputer}
                error={error}
                loading={loading}
                soundEnabled={soundEnabled}
                vibrationEnabled={vibrationEnabled}
                onToggleSound={toggleSound}
                onToggleVibration={toggleVibration}
              />
            ) : (
              <GameRoom
                roomId={roomId}
                mySymbol={mySymbol}
                state={state}
                onMove={handleMove}
                onRematch={handleRematch}
                onLeave={handleLeave}
                opponentLeft={opponentLeft}
              />
            )}
          </>
        )}

        <Footer />
      </div>
    </div>
  );
}