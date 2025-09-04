"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.section
      className="text-center p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-bold text-blue-700">🤍</h1>
      <p className="mt-2 text-gray-600 text-lg">
       Taufiq Qurrochman
      </p>
      <div className="mt-6 flex justify-center">
        <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
          <Image
            src="/nel.jpg"
            alt="Home Photo"
            width={500}
            height={300}
            className="rounded-xl"
          />
        </div>
      </div>
    </motion.section>
  );
}
