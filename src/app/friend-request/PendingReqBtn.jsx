"use client"

import { useRouter } from "next/navigation";
import { acceptFriendRequest, cancelFriendRequest } from "../actions/users/friendAction";
import Swal from "sweetalert2";

export default function PendingReqBtn({ children, type, reqId, name }) {
    const router = useRouter();

    const handleReqClick = async () => {
        if (type === "accept") {
            await acceptFriendRequest(reqId);
            Swal.fire({
                icon: "success",
                title: `${name}&apos;s`,
                text: "Friend request accepted successfully"
            })
        }
        if (type === "reject") {
            await cancelFriendRequest(reqId);
            Swal.fire({
                icon: "success",
                title: `${name}&apos;s`,
                text: "Friend request rejected"
            })
        }

        router.refresh();
    }

    return (
        <button onClick={handleReqClick} className="bg-blue-600 px-6 py-0.5 rounded-md text-white text-sm cursor-pointer">{children}</button>
    )
}
