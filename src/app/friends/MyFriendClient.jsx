"use client"

import { useEffect, useState } from "react";
import { socket } from "../socket";
import ChatBtn from "../components/ChatBtn";
import Image from "next/image";
import { FaUserSecret } from "react-icons/fa6";
import { useSession } from "../lib/auth-client";

export default function MyFriendClient({ initialFriends }) {
    const [friends, setFriends] = useState(initialFriends || []);
    const session = useSession();

    useEffect(() => {
        socket.on("user-status", ({ userId, isActive }) => {
            setFriends(prev =>
                prev.map(f =>
                    f._id.toString() === userId
                        ? { ...f, isActive }
                        : f
                )
            );
        });

        return () => {
            socket.off("user-status");
        };
    }, []);


    return (
        <>
            {friends.map((friend) => <li key={friend._id} className="list-none">
                <div className="flex justify-between items-center p-2">
                    <div className="flex gap-3 items-center">
                        <div className="w-12 shrink-0 relative">
                            {
                                friend.image ? <Image src={friend.image} width={48} height={48} alt={friend.name} className="w-12 h-12 rounded-full" /> : <FaUserSecret className="w-12 h-12 rounded-full" />
                            }
                            {
                                <span className={`inline-block h-3 w-3 rounded-full absolute bottom-1 right-0 ${friend.isActive ? "bg-green-400" : "bg-gray-300"}`} title={friend.isActive ? "Online" : "Offline"}></span>
                            }
                        </div>
                        <div>
                            <h2 className="font-semibold">{friend.name}</h2>
                            <p className="text-sm text-gray-400">10 Mutual friends</p>
                        </div>
                    </div>
                    <ChatBtn friendId={friend._id.toString()} myId={session?.data?.user?.id} />

                </div>
            </li>)}
        </>
    );
}