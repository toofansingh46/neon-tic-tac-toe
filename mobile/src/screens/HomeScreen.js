import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { colors } from "../theme.js";

export default function HomeScreen({ onCreate, onJoin, error, loading }) {
  const [name, setName] = useState("");
  const [roomId, setRoomId] = useState("");

  return (
    <View style={styles.panel}>
      <Text style={styles.label}>Your name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Toofan"
        placeholderTextColor={colors.textMuted}
        maxLength={20}
      />

      <Pressable
        style={[styles.btn, styles.btnBlue, !name.trim() && styles.btnDisabled]}
        disabled={loading || !name.trim()}
        onPress={() => onCreate(name)}
      >
        <Text style={[styles.btnText, { color: colors.blue }]}>Create Room</Text>
      </Pressable>

      <Text style={styles.divider}>— or join with a code —</Text>

      <Text style={styles.label}>Room code</Text>
      <TextInput
        style={styles.input}
        value={roomId}
        onChangeText={(t) => setRoomId(t.toUpperCase())}
        placeholder="e.g. 7F3QK"
        placeholderTextColor={colors.textMuted}
        maxLength={5}
        autoCapitalize="characters"
      />

      <Pressable
        style={[styles.btn, styles.btnRed, (!name.trim() || !roomId.trim()) && styles.btnDisabled]}
        disabled={loading || !name.trim() || !roomId.trim()}
        onPress={() => onJoin(name, roomId)}
      >
        <Text style={[styles.btnText, { color: colors.red }]}>Join Room</Text>
      </Pressable>

      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    width: "100%",
    backgroundColor: colors.panel,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 24,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.panelAlt,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.text,
    fontSize: 16,
    marginBottom: 18,
  },
  btn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 4,
  },
  btnBlue: { backgroundColor: "rgba(0,229,255,0.1)", borderColor: colors.blueDim },
  btnRed: { backgroundColor: "rgba(255,31,94,0.1)", borderColor: colors.redDim },
  btnDisabled: { opacity: 0.4 },
  btnText: { fontWeight: "800", letterSpacing: 1, textTransform: "uppercase" },
  divider: {
    textAlign: "center",
    color: colors.textMuted,
    marginVertical: 18,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  error: { color: colors.red, textAlign: "center", marginTop: 10 },
});
