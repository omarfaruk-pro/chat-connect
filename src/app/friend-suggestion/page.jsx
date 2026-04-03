import React from 'react'
import SendReqBtn from '../components/SendReqBtn'
import Image from 'next/image'

import { FaUserSecret } from "react-icons/fa6";
import { auth } from '../lib/auth';
import { headers } from 'next/headers';
import { getUsers } from '../actions/users/friendAction';
export default async function FriendSuggestion() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    const users = await getUsers(session?.user?.id);
    return (
        <div className="rounded-2xl max-w-7xl mx-auto bg-gray-800 text-white">
            <div className="p-5 divide-y space-y-5">
                {
                    users.length === 0 && <div className="text-center p-5">
                        <h2 className="text-3xl font-bold">No friends suggested</h2>
                        <p className="text-gray-400">You have not added any friends yet.</p>
                    </div>
                }
                {
                    users.length > 0 && users.map((user) => <div key={user._id}>
                        <div className="flex justify-between items-center p-2">
                            <div className="flex gap-3 items-center">
                                {
                                    user.image ? <Image src={user.image} width={48} height={48} alt={user.name} className="w-12 h-12 rounded-full" /> : <FaUserSecret className="w-12 h-12 rounded-full" />
                                }
                                <div>
                                    <h2 className="font-semibold">{user.name}</h2>
                                    <p className="text-sm text-gray-400">10 Mutual friends</p>
                                </div>
                            </div>
                            <SendReqBtn receiverId={user._id.toString()} senderId={session?.user?.id} />                </div>
                    </div>
                    )
                }
            </div>
        </div>
    )
}
