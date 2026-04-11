
import Link from "next/link";
import { FaUserPlus, FaUsers as FaUserFriends, FaPaperPlane } from "react-icons/fa6";

export default function HIW() {
    return (
        <section className=" py-16">
            <div className="container  grid md:grid-cols-3 gap-6 text-center">
                {[
                    { icon: <FaUserPlus className="mx-auto" />, title: "Create Account", href: "/signup" },
                    { icon: <FaUserFriends className="mx-auto" />, title: "Add Friends", href: "/friend-suggestion" },
                    { icon: <FaPaperPlane className="mx-auto" />, title: "Start Chatting", href: "/messenger" },
                ].map((item, i) => (
                    <Link href={item.href} key={i} className="bg-gray-800 p-6 rounded-2xl block shadow">
                        <div className="text-3xl mb-3 text-blue-400">{item.icon}</div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                    </Link>
                ))}
            </div>
        </section>
    )
}
