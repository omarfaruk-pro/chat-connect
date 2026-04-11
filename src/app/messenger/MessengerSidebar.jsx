"use client"
import Image from "next/image";
import { getMyRooms } from "../actions/users/chatAction";
import ChatFriendBtn from "./ChatFriendBtn";
import { FaUserSecret } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { TbLayoutSidebarLeftCollapse, TbLayoutSidebarLeftExpand } from "react-icons/tb";



export default function MessengerSidebar({ myId }) {
    const [roomOpen, setRoomOpen] = useState(false);
    const [myRooms, setMyRooms] = useState([]);

    useEffect(() => {
        const fetchRooms = async () => {
            const rooms = await getMyRooms(myId);
            setMyRooms(rooms);
        }
        fetchRooms();
    }, [myId])

    return (
        <>



            <button onClick={() => setRoomOpen(!roomOpen)} className={`md:hidden fixed z-50 top-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out backdrop-blur-xl bg-gray-900 border border-white/10 shadow-[inset_0_2px_6px_rgba(255,255,255,0.08),0_8px_25px_rgba(0,0,0,0.6)] rounded-full p-2.5 ${roomOpen ? "left-66" : "left-0"}`}>
                {
                    roomOpen
                        ? <TbLayoutSidebarLeftCollapse className="text-white text-xl drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]" />
                        : <TbLayoutSidebarLeftExpand className="text-white text-xl drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]" />
                }
            </button>

            <div
                className={`fixed md:relative top-0 left-0 h-full w-72 md:w-full transform transition-transform duration-300 ease-in-out ${roomOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static p-4 overflow-y-auto bg-gray-900 md:col-span-2 lg:col-span-1 z-5`}
            >
                {
                    myRooms.map((room) => <div key={room._id}>
                        <ChatFriendBtn roomId={room.conversationId} setRoomOpen={setRoomOpen}>
                            <div className="flex justify-between items-center p-2 pr-4">
                                <div className="flex gap-3 items-center text-left">
                                    {
                                        room.friend.image ? <Image src={room.friend.image} width={48} height={48} alt={room.friend.name} className="w-12 h-12 rounded-full" /> : <FaUserSecret className="w-12 h-12 rounded-full" />
                                    }
                                    <div>
                                        <h2 className="font-semibold">{room.friend.name}</h2>
                                        <p className={`text-sm ${room.unreadCount > 0 ? "font-bold text-gray-200" : " text-gray-400 font-normal"}`}>{room.lastMessage.text}</p>
                                    </div>
                                </div>
                                <div className="h-5 w-5 shrink-0 leading-none rounded-full bg-red-700 text-white font-sm">{room.unreadCount}</div>
                            </div>

                        </ChatFriendBtn>
                    </div>
                    )
                }
            </div>
        </>
    )
}