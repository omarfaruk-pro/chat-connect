"use client"

import { useRouter, useSearchParams } from "next/navigation";

export default function ChatFriendBtn({ children, roomId, setRoomOpen }) {
    const searchParams = useSearchParams();
    const router = useRouter();

    const room = searchParams.get("room");

    const handleClick = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("room", roomId);
        router.refresh();
        router.push(`/messenger?${params.toString()}`);
        setRoomOpen(false);
    };
    return (
        <button onClick={handleClick} className={`w-full  backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)] rounded-2xl ${room === roomId ? "bg-gray-900" : "bg-gray-700/40"}`}>
            {children}
        </button>
    )
}
