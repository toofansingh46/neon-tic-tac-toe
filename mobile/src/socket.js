import { io } from "socket.io-client";

// Update this to your machine's LAN IP when testing on a physical device,
// e.g. "http://192.168.1.24:5000" — "localhost" only works in simulators.
export const SERVER_URL = "http://localhost:5000";

export const socket = io(SERVER_URL, {
  autoConnect: false,
  transports: ["websocket"],
});
