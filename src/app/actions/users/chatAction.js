"use server"
import { ObjectId } from "mongodb";
import { getDb } from "@/app/lib/mongoConnect";

export async function sendMessage({ roomId, senderId, text }) {

    const db = await getDb();

    const message = {
        conversationId: new ObjectId(roomId),
        senderId: new ObjectId(senderId),
        text,
        seenBy: [new ObjectId(senderId)],
        createdAt: new Date()
    };

    await db.collection("messages").insertOne(message);

    await db.collection("conversations").updateOne(
        { _id: new ObjectId(roomId) },
        {
            $set: {
                lastMessage: {
                    text,
                    senderId: message.senderId,
                    createdAt: message.createdAt
                }
            }
        }
    );

    return message;
}

export async function markMessagesAsSeen({ roomId, userId }) {
    const db = await getDb();

    const res = await db.collection("messages").updateMany(
        {
            room: roomId,
            authorId: { $ne: userId },
            seenBy: { $ne: userId }
        },
        {
            $addToSet: {
                seenBy: userId
            }
        }
    );

    return res;
}




export async function getMyRooms(userId) {
    const db = await getDb();

    const myId = new ObjectId(userId);

    const chats = await db.collection("conversations").aggregate([

        // 1️⃣ only my conversations
        {
            $match: {
                members: myId
            }
        },

        // 2️⃣ get friendId
        {
            $addFields: {
                friendId: {
                    $arrayElemAt: [
                        {
                            $filter: {
                                input: "$members",
                                as: "m",
                                cond: { $ne: ["$$m", myId] }
                            }
                        },
                        0
                    ]
                }
            }
        },

        // 3️⃣ friend info
        {
            $lookup: {
                from: "user",
                localField: "friendId",
                foreignField: "_id",
                as: "friend"
            }
        },
        { $unwind: "$friend" },

        // 4️⃣ last message
        {
            $lookup: {
                from: "messages",
                let: { roomId: { $toString: "$_id" } },
                pipeline: [
                    {
                        $match: {
                            $expr: { $eq: ["$room", "$$roomId"] }
                        }
                    },
                    { $sort: { time: -1 } },
                    { $limit: 1 }
                ],
                as: "lastMessage"
            }
        },
        {
            $unwind: {
                path: "$lastMessage",
                preserveNullAndEmptyArrays: true
            }
        },

        // 🔥 5️⃣ unread count (FIXED + OPTIMIZED)
        {
            $lookup: {
                from: "messages",
                let: { roomId: { $toString: "$_id" } },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: ["$room", "$$roomId"] },
                                    { $ne: ["$authorId", userId] },
                                    { $not: { $in: [userId, "$seenBy"] } }
                                ]
                            }
                        }
                    },
                    { $count: "count" }
                ],
                as: "unread"
            }
        },

        // 6️⃣ normalize unread
        {
            $addFields: {
                unreadCount: {
                    $ifNull: [
                        { $arrayElemAt: ["$unread.count", 0] },
                        0
                    ]
                }
            }
        },

        // 7️⃣ final shape
        {
            $project: {
                _id: { $toString: "$_id" },
                conversationId: { $toString: "$_id" },

                friend: {
                    id: { $toString: "$friend._id" },
                    name: "$friend.name",
                    image: "$friend.image",
                    isActive: "$friend.isActive"
                },

                lastMessage: {
                    text: {
                        $ifNull: ["$lastMessage.message", "No message yet"]
                    },
                    time: "$lastMessage.time",
                    senderId: "$lastMessage.authorId"
                },

                unreadCount: 1
            }
        },

        // 8️⃣ sort like messenger
        {
            $sort: {
                "lastMessage.time": -1
            }
        }

    ]).toArray();

    return chats;
}