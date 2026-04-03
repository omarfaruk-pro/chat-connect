"use client"
import { useState } from "react";
import { sendFriendRequest } from "../actions/users/friendAction";
import Swal from "sweetalert2";

export default function SendReqBtn({ receiverId, senderId }) {
    const [pendingReq, setPendingReq] = useState(false);
    const [isSent, setIsSent] = useState(false);
    const sendReq = async () => {
        setPendingReq(true);
        const req = await sendFriendRequest({ senderId, receiverId });

        if (req.error) {
            Swal.fire({
                icon: "error",
                text: req.error
            })
        }
        if (req.success) {
            setIsSent(true);
            Swal.fire({
                icon: "success",
                text: "Friend request send successfully"
            })
        }
        setPendingReq(false);
    }

    return (
        <button onClick={sendReq} className="bg-blue-600 px-6 py-2 rounded-md text-white font-semibold cursor-pointer" disabled={pendingReq || isSent}>{isSent ? "Request Sent" : "Send Request"}</button>
    )
}
