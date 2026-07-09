import { io } from "socket.io-client";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

// autoConnect: false so we only open the socket once the player actually
// creates or joins a room.
export const socket = io(SERVER_URL, { autoConnect: false });
