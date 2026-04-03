
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import { getFriends } from "../actions/users/friendAction";
import MyFriendClient from "./MyFriendClient";
import Link from "next/link";


export default async function MyFriend() {

    const session = await auth.api.getSession({
        headers: await headers(),
    })

    const friends = await getFriends(session?.user?.id);

    return (
        <>
            <div className="max-w-7xl mx-auto">
                {
                    !session ? <div className="text-center p-5 min-h-[80vh] flex flex-col items-center justify-center">
                        <h2 className="text-3xl font-bold mb-8">You are not logged in</h2>
                        <p className="text-gray-400 mb-6">Please login to see your friends.</p>
                        <Link href="/login" className='bg-amber-600 px-6 py-2 rounded-md text-white font-semibold inline-block'>Login</Link>
                    </div> :

                        <div className="mb-6 rounded-2xl bg-gray-800 text-white p-5">

                            {
                                friends.length === 0 ? <div className="text-center p-5">
                                    <h2 className="text-3xl font-bold mb-4">No friends found</h2>
                                    <p className="text-gray-400">You have not added any friends yet.</p>
                                    <Link href="/friend-suggestion" className='bg-amber-600 px-6 py-2 rounded-md text-white font-semibold inline-block mt-4'>Add friends</Link>
                                </div>
                                    :
                                    <MyFriendClient initialFriends={friends} />
                            }
                        </div>
                }
            </div>
        </>
    )
}
