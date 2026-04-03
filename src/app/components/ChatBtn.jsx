"use client"
import { useRouter } from "next/navigation";
import { getOrCreateRoom } from "../actions/users/friendAction";

export default function ChatBtn({ friendId, myId }) {
    const router = useRouter();
    const handleChat = async () => {
        const room = await getOrCreateRoom(myId, friendId);
        router.push(`/messenger?room=${room.roomId}`);
    }
    return (
        <button onClick={handleChat} className="bg-blue-600 px-6 py-2 rounded-md text-white font-semibold cursor-pointer">Chat</button>
    )
}
