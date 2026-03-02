import React, { createContext, useContext } from "react";
import io from "socket.io-client";

const SocketContext = createContext(null);

const SOCKET_URL =
    process.env.REACT_APP_SOCKET_URL || `http://${window.location.hostname}:5000`;

const socket = io(SOCKET_URL, {
    autoConnect: false,
    transports: ["websocket", "polling"],
});

export function SocketProvider({ children }) {
    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
}

export function useSocket() {
    return useContext(SocketContext);
}