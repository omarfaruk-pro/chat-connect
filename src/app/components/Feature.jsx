import { FaComments, FaBolt, FaUserCheck, FaCheckDouble, FaKeyboard, FaLock } from "react-icons/fa6";


export function Features() {
    const items = [
        { icon: <FaBolt />, title: "Fast Messaging", desc: "Instant message delivery" },
        { icon: <FaLock />, title: "Secure", desc: "Your chats are safe" },
        { icon: <FaKeyboard />, title: "Typing Indicator", desc: "See when typing" }
    ];

    return (
        <section className="py-16">
            <div className="container  grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                {[
                    { icon: <FaComments />, title: "Real-time Messaging" },
                    { icon: <FaUserCheck />, title: "Online Status" },
                    { icon: <FaCheckDouble />, title: "Seen Indicator" },
                    { icon: <FaKeyboard />, title: "Typing Indicator" },
                    { icon: <FaLock />, title: "Secure Chat" },
                    { icon: <FaBolt />, title: "Fast Performance" }
                ].map((item, i) => (
                    <div key={i} className="bg-gray-800 p-6 rounded-2xl shadow flex flex-col items-center sm:block">
                        <div className="text-3xl mb-3 text-blue-400">{item.icon}</div>
                        <h3 className="text-xl font-semibold">{item.title}</h3>
                    </div>
                ))}
            </div>
        </section>
    );
}