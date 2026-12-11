import { io } from "socket.io-client";
import { API_ORIGIN } from "@/api/baseUrl";

const socketOptions = {
  path:            "/socket.io",
  withCredentials: true,
  transports:      ["websocket", "polling"],
  autoConnect:     false,
};

const socket = io(API_ORIGIN, socketOptions);

export default socket;
