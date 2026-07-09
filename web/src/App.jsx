import { useEffect, useState, useCallback } from "react";
import { socket } from "./socket.js";
import Home from "./components/Home.jsx";
import GameRoom from "./components/GameRoom.jsx";
import ComputerGame from "./components/ComputerGame.jsx";
import Footer from "./components/Footer.jsx";
import Background from "./components/Background.jsx";

export default function App() {
  const [roomId, setRoomId] = useState(null);
  const [mySymbol, setMySymbol] = useState(null);
  const [state, setState] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [opponentLeft, setOpponentLeft] = useState(false);
  const [computerGame, setComputerGame] = useState(null); // { playerName, difficulty } | null

  useEffect(() => {
    function handleUpdate(newState) {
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
  }, []);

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
  }, []);

  const handlePlayComputer = useCallback((name, difficulty) => {
    setComputerGame({ playerName: name.trim() || "You", difficulty });
  }, []);

  const handleLeaveComputer = useCallback(() => {
    setComputerGame(null);
  }, []);

  return (
    <div className="app-shell">
      <Background />

      <div className="app-content">
        <h1 className="brand">
          <span className="blue">Neon</span> Tic <span className="red">Tac</span> Toe
        </h1>
        <p className="subtitle">Real-time multiplayer · MERN + Socket.IO</p>

        {computerGame ? (
          <ComputerGame
            playerName={computerGame.playerName}
            difficulty={computerGame.difficulty}
            onLeave={handleLeaveComputer}
          />
        ) : !roomId || !state ? (
          <Home
            onCreate={handleCreate}
            onJoin={handleJoin}
            onPlayComputer={handlePlayComputer}
            error={error}
            loading={loading}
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

        <Footer />
      </div>
    </div>
  );
}