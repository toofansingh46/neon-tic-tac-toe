import { View, Text, Pressable, StyleSheet } from "react-native";
import Board from "../components/Board.js";
import { colors } from "../theme.js";

function statusText(state, mySymbol) {
  if (state.status === "waiting") return "Waiting for an opponent to join…";
  if (state.status === "finished") {
    if (state.winner === "DRAW") return "It's a draw";
    const won = state.winner === mySymbol;
    return `${state.winner} wins${won ? " — that's you!" : ""}`;
  }
  const isYou = state.turn === mySymbol;
  return `${state.turn}'s turn${isYou ? " (you)" : ""}`;
}

export default function GameScreen({ roomId, mySymbol, state, onMove, onRematch, onLeave, opponentLeft }) {
  const canPlay = state.status === "playing" && state.turn === mySymbol;
  const statusColor = state.status === "finished" ? (state.winner === "X" ? colors.blue : state.winner === "O" ? colors.red : colors.text) : state.turn === "X" ? colors.blue : colors.red;

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          ROOM <Text style={styles.bold}>{roomId}</Text>
        </Text>
        <Text style={styles.headerText}>
          YOU: <Text style={styles.bold}>{mySymbol}</Text>
        </Text>
      </View>

      <View style={styles.scoreboard}>
        {state.players.map((p) => (
          <View key={p.symbol} style={styles.chip}>
            <Text style={styles.chipName}>{p.name}</Text>
            <Text style={{ color: p.symbol === "X" ? colors.blue : colors.red, fontWeight: "800" }}>{p.symbol}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.status, { color: statusColor }]}>{statusText(state, mySymbol)}</Text>

      {opponentLeft && <Text style={styles.error}>Opponent disconnected. Waiting for a new challenger…</Text>}

      <Board board={state.board} onCellPress={onMove} winnerLine={state.winnerLine} canPlay={canPlay} />

      {state.status === "finished" && (
        <Pressable style={styles.rematchBtn} onPress={onRematch}>
          <Text style={{ color: colors.blue, fontWeight: "800", letterSpacing: 1 }}>REMATCH</Text>
        </Pressable>
      )}

      <Pressable onPress={onLeave} style={{ marginTop: 16 }}>
        <Text style={{ color: colors.textMuted, textDecorationLine: "underline" }}>Leave room</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", width: "100%" },
  header: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginBottom: 14 },
  headerText: { color: colors.textMuted, fontSize: 13, letterSpacing: 1 },
  bold: { color: colors.text, fontWeight: "800" },
  scoreboard: { flexDirection: "row", gap: 12, width: "100%", marginBottom: 16 },
  chip: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    padding: 10,
    backgroundColor: colors.panel,
    alignItems: "center",
  },
  chipName: { color: colors.text, marginBottom: 4 },
  status: { fontSize: 16, fontWeight: "700", marginBottom: 18, letterSpacing: 0.5 },
  error: { color: colors.red, marginBottom: 12, textAlign: "center" },
  rematchBtn: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: colors.blueDim,
    backgroundColor: "rgba(0,229,255,0.1)",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 28,
  },
});
