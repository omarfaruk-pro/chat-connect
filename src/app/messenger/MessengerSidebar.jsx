import Image from "next/image";
import { getMyRooms } from "../actions/users/chatAction";
import ChatFriendBtn from "./ChatFriendBtn";
import { FaUserSecret } from "react-icons/fa6";


export default async function MessengerSidebar({ myId }) {
    const myRooms = await getMyRooms(myId);
    console.log(myRooms)
    return (
        <div className="space-y-3">
            {
                myRooms.map((room) => <div key={room._id}>
                    <ChatFriendBtn roomId={room.conversationId}>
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
    )
}