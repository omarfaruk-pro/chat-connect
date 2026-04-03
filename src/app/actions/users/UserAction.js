"use server"
import { getDb } from "@/app/lib/mongoConnect";
import { ObjectId } from "mongodb";

export async function updateActiveStatus(userId, isActive) {
    const db = await getDb();
    console.log(userId)
    await db.collection("user").updateOne({ _id: new ObjectId(userId) }, { $set: { isActive } });
    return { success: true };
}


export async function getUserNotifications(userId) {
    const db = await getDb();

    if (!userId) return { hasPendingFriend: false, hasUnseenMsg: false };
    const myId = new ObjectId(userId);

    // 🔥 1️⃣ pending friend request check
    const pendingReq = await db.collection("friend_requests").findOne({
        receiverId: userId,
        status: "pending"
    });


    // 🔥 2️⃣ unseen message check (FAST - only existence check)
    const unseenMsg = await db.collection("messages").aggregate([
        {
            $match: {
                authorId: { $ne: userId },
                seenBy: { $ne: userId }
            }
        },
        {
            $lookup: {
                from: "conversations",
                let: { roomId: "$room" },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: [{ $toString: "$_id" }, "$$roomId"] },
                                    { $in: [myId, "$members"] }
                                ]
                            }
                        }
                    }
                ],
                as: "conv"
            }
        },
        {
            $match: {
                "conv.0": { $exists: true }
            }
        },
        { $limit: 1 } // 🔥 super important (fast)
    ]).toArray();

    return {
        hasPendingFriend: !!pendingReq,
        hasUnseenMsg: unseenMsg.length > 0
    };
}