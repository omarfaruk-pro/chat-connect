
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import { getFriendFromRoom } from "../actions/users/friendAction";
import { redirect } from "next/navigation";
import MessengerSidebar from "./MessengerSidebar";
import Chat from "./Chat";
import { FaComments } from "react-icons/fa6";



export default async function MessengerPage({ searchParams }) {
    const { room: roomId } = await searchParams;
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        redirect("/login")
    }


    const friendInfo = await getFriendFromRoom(roomId, session?.user?.id);
    return (
        <>
            <div className="grid md:grid-cols-5 lg:grid-cols-4 gap-2 container mt-8">
                <MessengerSidebar myId={session?.user?.id} />
                <div className="col-span-3">
                    {
                        roomId ? <Chat roomId={roomId} friendInfo={friendInfo} /> : <div className="text-center p-10 rounded-3xl bg-gray-900/60 backdrop-blur-lg border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(255,255,255,0.05)_inset] w-full h-full">

                            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-blue-500/20">
                                <FaComments className="text-4xl text-blue-400" />
                            </div>

                            {/* Title */}
                            <h2 className="text-2xl font-semibold mb-2">
                                No Conversation Selected
                            </h2>

                            {/* Subtitle */}
                            <p className="text-gray-400 text-sm">
                                Pick a chat from the left to start messaging.
                            </p>

                        </div>
                    }

                </div>
            </div>
        </>
    )
}
