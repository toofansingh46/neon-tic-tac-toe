import { View, Text, Pressable, StyleSheet, Dimensions } from "react-native";
import { colors } from "../theme.js";

const SIZE = Math.min(Dimensions.get("window").width - 64, 360);
const CELL = (SIZE - 4 * 8) / 3;

export default function Board({ board, onCellPress, winnerLine, canPlay }) {
  return (
    <View style={styles.board}>
      {board.map((value, index) => {
        const isWin = winnerLine?.includes(index);
        const symbolColor = value === "X" ? colors.blue : value === "O" ? colors.red : colors.text;

        return (
          <Pressable
            key={index}
            disabled={!!value || !canPlay}
            onPress={() => onCellPress(index)}
            style={[
              styles.cell,
              isWin && { backgroundColor: "rgba(255,255,255,0.04)" },
            ]}
          >
            <Text style={[styles.symbol, { color: symbolColor }]}>{value}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: SIZE,
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: colors.panel,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 8,
    gap: 8,
  },
  cell: {
    width: CELL,
    height: CELL,
    backgroundColor: colors.panelAlt,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  symbol: {
    fontSize: CELL * 0.5,
    fontWeight: "800",
  },
});
