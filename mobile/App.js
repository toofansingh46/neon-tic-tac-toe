import { useEffect, useState, useCallback } from "react";
import { SafeAreaView, View, Text, StyleSheet, StatusBar } from "react-native";
import { socket } from "./src/socket.js";
import { colors } from "./src/theme.js";
import HomeScreen from "./src/screens/HomeScreen.js";
import GameScreen from "./src/screens/GameScreen.js";

export default function App() {
  const [roomId, setRoomId] = useState(null);
  const [mySymbol, setMySymbol] = useState(null);
  const [state, setState] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [opponentLeft, setOpponentLeft] = useState(false);

  useEffect(() => {
    const handleUpdate = (newState) => {
      setState(newState);
      setOpponentLeft(false);
    };
    const handleOpponentLeft = () => setOpponentLeft(true);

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
    (index) => socket.emit("game:move", { roomId, index }),
    [roomId]
  );

  const handleRematch = useCallback(() => socket.emit("game:rematch", { roomId }), [roomId]);

  const handleLeave = useCallback(() => {
    socket.disconnect();
    setRoomId(null);
    setMySymbol(null);
    setState(null);
    setError("");
    setOpponentLeft(false);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View style={styles.container}>
        <Text style={styles.brand}>
          <Text style={{ color: colors.blue }}>NEON</Text> TIC <Text style={{ color: colors.red }}>TAC</Text> TOE
        </Text>
        <Text style={styles.subtitle}>Real-time multiplayer · MERN + Socket.IO</Text>

        {!roomId || !state ? (
          <HomeScreen onCreate={handleCreate} onJoin={handleJoin} error={error} loading={loading} />
        ) : (
          <GameScreen
            roomId={roomId}
            mySymbol={mySymbol}
            state={state}
            onMove={handleMove}
            onRematch={handleRematch}
            onLeave={handleLeave}
            opponentLeft={opponentLeft}
          />
        )}
      </View>

      <Text style={styles.devFooter}>
        Developed by <Text style={{ color: colors.blue }}>Toofan Singh</Text>
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  brand: { fontSize: 24, fontWeight: "900", letterSpacing: 2, color: colors.text, marginBottom: 4 },
  subtitle: { color: colors.textMuted, marginBottom: 24, fontSize: 13 },
  devFooter: {
    position: "absolute",
    right: 12,
    bottom: 8,
    fontSize: 11,
    color: colors.textMuted,
    opacity: 0.7,
  },
});
