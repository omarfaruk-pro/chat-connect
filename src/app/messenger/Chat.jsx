"use client";

import { useEffect, useRef, useState } from "react";
import { socket } from "../socket";
import { useSession } from "../lib/auth-client";
import Image from "next/image";
import { FaCheck, FaCheckDouble, FaUserSecret } from "react-icons/fa6";
import { markMessagesAsSeen } from "../actions/users/chatAction";

export default function Chat({ friendInfo, roomId }) {
    const session = useSession();
    const myInfo = session?.data?.user;
    const [messages, setMessages] = useState([]);
    const [typingMsg, setTypingMsg] = useState(false);
    const [message, setMessage] = useState("");
    const messagesEndRef = useRef(null);


    console.log(typingMsg)
    const lastSeenIndex = messages
        .map((msg, index) =>
            msg.seenBy?.includes(friendInfo?.id) ? index : -1
        )
        .filter(index => index !== -1)
        .pop();

    useEffect(() => {
        socket.emit("join_room", roomId);

        socket.on("message_history", (data) => {
            setMessages(data);
        });

        const receiveMessage = (data) => {
            setMessages((prev) => [...prev, data]);
        };

        const typingListener = (user) => {
            setTypingMsg(true);
            setTimeout(() => setTypingMsg(false), 2000);
        };

        socket.on("receive_message", receiveMessage);
        socket.on("user_typing", typingListener);

        return () => {
            socket.off("receive_message", receiveMessage);
            socket.off("user_typing", typingListener);
            socket.emit("leave_room", roomId);
        };

    }, [roomId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages])


    const lastMessage = messages[messages.length - 1];
    useEffect(() => {
        if (!roomId || !myInfo?.id || messages.length === 0) return;

        markMessagesAsSeen({
            roomId,
            userId: myInfo.id
        });

        socket.emit("message-seen", {
            messageId: lastMessage?._id,
            roomId,
            userId: myInfo.id
        });

    }, [roomId, myInfo?.id, messages.length, lastMessage?._id]);


    const sendMessage = () => {
        if (message.trim()) {
            const messageData = {
                room: roomId,
                author: myInfo?.name,
                authorId: myInfo?.id,
                message,
                time: new Date(),
                seenBy: [],
            }
            socket.emit('send_message', messageData);
            setMessage('');
        }
    };

    useEffect(() => {
        const handleSeen = ({ messageId, userId }) => {
            setMessages(prev =>
                prev.map(msg => {
                    if (msg._id === messageId) {
                        return {
                            ...msg,
                            seenBy: msg.seenBy?.includes(userId)
                                ? msg.seenBy
                                : [...(msg.seenBy || []), userId]
                        };
                    }
                    return msg;
                })
            );
        };

        socket.on("message-seen", handleSeen);

        return () => socket.off("message-seen", handleSeen);
    }, []);

    function formatTime(time) {
        const date = new Date(time);

        return (
            date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }) +
            " " +
            date.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            })
                .replace(":", ".")
                .replace(" AM", "AM")
                .replace(" PM", "PM")
        );
    }

    const handleTyping = () => {
        socket.emit('typing', { friendName: friendInfo?.name, room: roomId });
    }
    return (
        <>
            <div className=" rounded-4xl text-white bg-gray-800 p-10 shadow">
                <div className="flex gap-3 items-center mb-3">
                    {
                        friendInfo?.image ? <Image src={friendInfo?.image} width={48} height={48} alt={friendInfo?.name} className="w-12 h-12 rounded-full" /> : <FaUserSecret className="w-12 h-12 rounded-full" />
                    }
                    <div>
                        <p className="text-sm text-gray-400">Talk with</p>
                        <h2 className="font-semibold">{friendInfo?.name}</h2>
                    </div>
                </div>
                <div className="h-64 overflow-y-auto border p-2 mb-2 bg-gray-500 rounded space-y-2">
                    {messages.map((msg, index) => {
                        const isMyMessage = myInfo?.name === msg.author;
                        const showSeenIcon = index === lastSeenIndex;
                        return (
                            <div key={msg._id} title={formatTime(msg.time)} className={`flex justify-between items-end ${isMyMessage && "flex-row-reverse"}`}>
                                <div className={`${isMyMessage && "justify-end"} flex items-start gap-2`}>
                                    <div className={`w-12 shrink-0 ${isMyMessage && "hidden"}`}>
                                        {
                                            friendInfo?.image ? <Image src={friendInfo.image} width={48} height={48} alt={friendInfo?.name} className="w-12 h-12 rounded-full" /> : <FaUserSecret className="w-12 h-12 rounded-full" />
                                        }
                                    </div>
                                    <div>
                                        <span className={`block font-semibold ${myInfo?.name === msg.author && "hidden"}`}>{msg.author} </span>{" "}
                                        {msg.message}
                                    </div>
                                </div>
                                <div>
                                    {isMyMessage && showSeenIcon && (
                                        <FaCheck size={16} className="text-blue-300" />
                                    )}
                                </div>

                            </div>
                        )
                    })}
                    {
                        typingMsg && (
                            <div className="flex items-center gap-2 font-semibold italic text-gray-900">

                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-gray-900 rounded-full animate-[bounce_0.8s_infinite] [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-gray-900 rounded-full animate-[bounce_0.8s_infinite] [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-gray-900 rounded-full animate-[bounce_0.8s_infinite]"></span>
                                </div>

                                <span className="animate-pulse">Typing...</span>

                            </div>
                        )
                    }
                    <div ref={messagesEndRef} />
                </div>

                <p className="text-sm italic  mb-2">{typingMsg}</p>

                <input
                    type="text"
                    value={message}
                    placeholder="Type a message..."
                    onChange={(e) => {
                        setMessage(e.target.value);
                        handleTyping();
                    }}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    className="flex-1 p-2 border rounded"
                />
            </div>
        </>
    )
}
