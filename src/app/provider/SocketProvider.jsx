"use client"

import { useEffect } from "react";
import { socket } from "../socket";
import { useSession } from "../lib/auth-client";

export default function SocketProvider() {
    const { data } = useSession();
    const userId = data?.user?.id;
    useEffect(() => {
        if (!userId) return;

        socket.io.opts.query = { userId };

        socket.connect();

        return () => {
            socket.disconnect();
            socket.off("connect");
        };
    }, [userId]);

    return null;
}