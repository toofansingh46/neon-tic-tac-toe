import { useState } from "react";

export default function Home({ onCreate, onJoin, error, loading }) {
  const [name, setName] = useState("");
  const [roomId, setRoomId] = useState("");

  return (
    <div className="panel">
      <div className="field">
        <label>Your name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Toofan"
          maxLength={20}
        />
      </div>

      <button
        className="btn btn-blue"
        disabled={loading || !name.trim()}
        onClick={() => onCreate(name)}
      >
        Create Room
      </button>

      <div className="divider">or join with a code</div>

      <div className="field">
        <label>Room code</label>
        <input
          value={roomId}
          onChange={(e) => setRoomId(e.target.value.toUpperCase())}
          placeholder="e.g. 7F3QK"
          maxLength={5}
        />
      </div>

      <button
        className="btn btn-red"
        disabled={loading || !name.trim() || !roomId.trim()}
        onClick={() => onJoin(name, roomId)}
      >
        Join Room
      </button>

      {error && <div className="error-text">{error}</div>}
    </div>
  );
}
