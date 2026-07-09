export default function Splash({ onEnter }) {
  return (
    <div className="splash-panel">
      <div className="splash-logo">
        <span className="splash-symbol blue">X</span>
        <span className="splash-symbol red">O</span>
      </div>

      <h1 className="brand brand-hero">
        <span className="blue">Neon</span> Tic <span className="red">Tac</span> Toe
      </h1>
      <p className="subtitle">Real-time multiplayer · MERN + Socket.IO</p>

      <p className="splash-credit">
        Developed by <span className="accent">Toofan Singh</span>
      </p>

      <button className="btn btn-blue btn-enter" onClick={onEnter}>
        Enter Game
      </button>
    </div>
  );
}