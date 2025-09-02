"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-center p-6">
      
      {/* Heading Animation */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold mb-6 text-white drop-shadow-lg"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        School Management Portal
      </motion.h1>

      {/* Subtext Animation */}
      <motion.p
        className="mb-10 text-lg text-white/90"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Welcome! Please choose an option below:
      </motion.p>

      {/* Buttons Animation */}
      <motion.div
        className="flex space-x-6"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <Link href="/addSchool">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-lg"
          >
            ➕ Add School
          </motion.button>
        </Link>

        <Link href="/showSchools">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg"
          >
            🏫 Show Schools
          </motion.button>
        </Link>
      </motion.div>
    </main>
  );
}
