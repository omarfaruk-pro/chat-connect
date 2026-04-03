"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="text-center py-28 px-4">
            <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text"
            >
                Chat Without Limits
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-gray-400 max-w-2xl mx-auto mb-8"
            >
                Connect instantly with your friends using fast, secure and real-time messaging.
            </motion.p>

            <Link href="/messenger"
                className="bg-blue-600 px-8 py-3 rounded-xl duration-300 text-lg hover:scale-105"
            >
                Start Chatting
            </Link>
        </section>
    );
}