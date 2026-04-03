import Image from "next/image";
import { FaUserSecret } from "react-icons/fa6";
import { getPendingRequests } from "../actions/users/friendAction";
import { headers } from "next/headers";
import PendingReqBtn from "./PendingReqBtn";
import { auth } from "../lib/auth";


export default async function PendingFriend() {

    const session = await auth.api.getSession({
        headers: await headers(),
    })

    const friendsReq = await getPendingRequests(session?.user?.id);
    return (
        <>
            <div className="max-w-7xl mx-auto rounded-2xl bg-gray-800 text-white">
                <div className="p-5 divide-y">
                    {
                        friendsReq.length === 0 && <div className="text-center p-5">
                            <h2 className="text-3xl font-bold">No pending friend requests</h2>
                            <p className="text-gray-400">You have no pending friend requests.</p>
                        </div>
                    }
                    {
                        friendsReq.length > 0 && friendsReq.map((user) => <div key={user._id}>
                            <div className="flex justify-between items-center p-2">
                                <div className="flex gap-3 items-center">
                                    {
                                        user.sender?.image ? <Image src={user.sender.image} width={48} height={48} alt={user.sender.name} className="w-12 h-12 rounded-full" /> : <FaUserSecret className="w-12 h-12 rounded-full" />
                                    }
                                    <div>
                                        <h2 className="font-semibold">{user.sender.name}</h2>
                                        <p className="text-sm text-gray-400">10 Mutual friends</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <PendingReqBtn type="accept" name={user?.sender?.name} reqId={user._id.toString()}>Accept</PendingReqBtn>
                                    <PendingReqBtn type="reject" name={user?.sender?.name} reqId={user._id.toString()}>Reject</PendingReqBtn>
                                </div>
                            </div>
                        </div>)
                    }
                </div>
            </div>
        </>
    )
}
