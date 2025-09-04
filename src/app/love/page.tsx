"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Love() {
  return (
    <motion.section
      className="text-center p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-bold text-blue-700">Taufiq</h1>

      <div className="mt-6 flex justify-center">
        <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-lg">
          <Image
            src="/top.jpg"
            alt="Love Photo"
            width={500}
            height={300}
            className="rounded-xl"
          />
          {/* Deskripsi foto */}
          <p className="mt-4 text-gray-700 text-base">
           LOVEEE UUUUUUUU
          </p>
        </div>
      </div>
    </motion.section>
  );
}
