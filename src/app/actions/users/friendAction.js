"use server"

import { getDb } from "@/app/lib/mongoConnect";
import { ObjectId } from "mongodb";

export async function getUser(userId) {
    const db = await getDb();
    const currentUserId = new ObjectId(userId);

    const user = await db.collection("user").findOne({ _id: currentUserId });

    return user;
}

export async function getUsers(userId) {
    const db = await getDb();
    const currentUserId = new ObjectId(userId);

    const users = await db.collection("user").aggregate([
        {
            $match: {
                _id: { $ne: currentUserId }
            }
        },

        {
            $lookup: {
                from: "friendships",
                let: { userId: { $toString: "$_id" } },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $or: [
                                    {
                                        $and: [
                                            { $eq: ["$user1", "$$userId"] },
                                            { $eq: ["$user2", userId] }
                                        ]
                                    },
                                    {
                                        $and: [
                                            { $eq: ["$user2", "$$userId"] },
                                            { $eq: ["$user1", userId] }
                                        ]
                                    }
                                ]
                            }
                        }
                    }
                ],
                as: "friendship"
            }
        },

        {
            $lookup: {
                from: "friend_requests",
                let: { userId: { $toString: "$_id" } },
                pipeline: [
                    {
                        $match: {
                            status: "pending",
                            $expr: {
                                $or: [
                                    {
                                        $and: [
                                            { $eq: ["$senderId", "$$userId"] },
                                            { $eq: ["$receiverId", userId] }
                                        ]
                                    },
                                    {
                                        $and: [
                                            { $eq: ["$receiverId", "$$userId"] },
                                            { $eq: ["$senderId", userId] }
                                        ]
                                    }
                                ]
                            }
                        }
                    }
                ],
                as: "request"
            }
        },

        {
            $match: {
                friendship: { $size: 0 },
                request: { $size: 0 }
            }
        },

        {
            $project: {
                _id: { $toString: "$_id" },
                name: 1,
                email: 1,
                image: 1
            }
        }
    ]).toArray();

    return users;
}
export async function sendFriendRequest({ senderId, receiverId }) {

    if (senderId === receiverId) {
        return { error: "You can't send request to yourself" };
    }

    const db = await getDb();

    const existing = await db.collection("friend_requests").findOne({
        senderId,
        receiverId,
    });

    if (existing) {
        return { error: "Request already sent" };
    }

    await db.collection("friend_requests").insertOne({
        senderId,
        receiverId,
        status: "pending",
        sendAt: new Date(),
        respondAt: null
    });

    return { success: true };
}


export async function acceptFriendRequest(requestId) {

    const db = await getDb();

    const request = await db.collection("friend_requests").findOne({
        _id: new ObjectId(requestId)
    });

    if (!request) {
        return { error: "Request not found" };
    }
    const alreadyFriend = await db.collection("friendships").findOne({
        $or: [
            { user1: request.senderId, user2: request.receiverId },
            { user1: request.receiverId, user2: request.senderId }
        ]
    });

    if (alreadyFriend) {
        return { error: "Already friends" };
    }

    await db.collection("friend_requests").updateOne(
        { _id: request._id },
        {
            $set: {
                status: "accepted",
                respondAt: new Date()
            }
        }
    );

    await db.collection("friendships").insertOne({
        user1: request.senderId,
        user2: request.receiverId,
        createdAt: new Date()
    });

    const room = await db.collection("conversations").insertOne({
        type: "private",
        members: [request.senderId, request.receiverId],
        createdAt: new Date()
    });

    return {
        success: true,
        roomId: room.insertedId.toString()
    };
}



export async function cancelFriendRequest(requestId) {

    const db = await getDb();

    await db.collection("friend_requests").deleteOne({
        _id: new ObjectId(requestId)
    });

    return { success: true };
}



export async function getFriends(userId) {


    const db = await getDb();

    const friendships = await db.collection("friendships").find({
        $or: [
            { user1: userId },
            { user2: userId }
        ]
    }).toArray();


    const friendIds = friendships.map(f =>
        f.user1.toString() === userId ? f.user2 : f.user1
    );


    const objectFriendIds = friendIds.map(id => new ObjectId(id));

    const friends = await db.collection("user").find({
        _id: { $in: objectFriendIds }
    }).toArray();

    return friends.map(f => ({
        ...f,
        _id: f._id.toString()
    }));
}


export async function getPendingRequests(userId) {

    const db = await getDb();



    const requests = await db.collection("friend_requests").aggregate([
        {
            $match: {
                receiverId: userId,
                status: "pending"
            }
        },
        {
            $lookup: {
                from: "user",
                let: {
                    senderIdObj: { $toObjectId: "$senderId" }
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $eq: ["$_id", "$$senderIdObj"]
                            }
                        }
                    }
                ],
                as: "sender"
            }
        },
        {
            $unwind: "$sender"
        },
        {
            $project: {
                _id: 1,
                status: 1,
                sendAt: 1,

                // sender info
                sender: {
                    _id: { $toString: "$sender._id" },
                    name: "$sender.name",
                    email: "$sender.email",
                    image: "$sender.image"
                }
            }
        }
    ]).toArray();

    return requests;
}


export async function getOrCreateRoom(userId, friendId) {
    const db = await getDb();

    const u1 = new ObjectId(userId);
    const u2 = new ObjectId(friendId);

    let room = await db.collection("conversations").findOne({
        type: "private",
        members: { $all: [u1, u2] }
    });

    if (!room) {
        const result = await db.collection("conversations").insertOne({
            type: "private",
            members: [u1, u2],
            createdAt: new Date()
        });

        room = {
            _id: result.insertedId
        };
    }

    return {
        roomId: room._id.toString()
    };
}



export async function getFriendFromRoom(roomId, userId) {
    const db = await getDb();

    const room = await db.collection("conversations").findOne({
        _id: new ObjectId(roomId)
    });

    if (!room) {
        return { error: "Room not found" };
    }

    const members = room.members;

    const friendId = members.find(
        id => id.toString() !== userId
    );

    if (!friendId) {
        return { error: "Friend not found" };
    }

    const friend = await db.collection("user").findOne({
        _id: friendId
    });

    if (!friend) {
        return { error: "User not found" };
    }

    return {
        id: friend._id.toString(),
        name: friend.name,
        email: friend.email,
        image: friend.image,
        isActive: friend.isActive

    };
}