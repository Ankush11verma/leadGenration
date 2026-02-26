"use client";

import React from "react";
import { count } from "@/app/api/data";
import Image from "next/image";
import CountUp from "react-countup";
import { motion } from "framer-motion";

interface CounterProps {
  isColorMode: boolean;
}

const Counter: React.FC<CounterProps> = ({ isColorMode }) => {
  return (
    <section
      className={`relative overflow-hidden py-0 ${
        isColorMode
          ? "dark:bg-darklight bg-section"
          : "dark:bg-darkmode bg-white" 
      }`}
    >
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-24">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Impact in{" "}
            <span className="bg-gradient-to-r from-green-500 to-orange-500 bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Measurable growth. Real results. Proven performance.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {count.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative p-10 rounded-3xl 
bg-white/60 dark:bg-white/5 
hover:bg-gray-100 dark:hover:bg-black/40
backdrop-blur-xl border border-white/20 
shadow-xl transition-all duration-500 
hover:-translate-y-4 hover:shadow-2xl"
            >
              {/* Animated Glow Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-green-500/20 via-transparent to-orange-500/20 opacity-0 group-hover:opacity-100 transition duration-500 blur-xl" />

              <div className="relative flex flex-col items-center text-center gap-6">
                {/* Animated Icon */}
                <div className="p-5 rounded-full bg-gradient-to-br from-green-100 to-orange-100 dark:from-green-500/20 dark:to-orange-500/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Image
                    src={item.icon}
                    alt="icon"
                    width={36}
                    height={36}
                    unoptimized
                  />
                </div>

                {/* Counter */}
                <span className="text-5xl font-extrabold bg-gradient-to-r from-green-500 to-orange-500 bg-clip-text text-transparent">
                  <CountUp end={item.value} duration={2.5} enableScrollSpy />
                </span>

                <p className="text-base text-gray-600 dark:text-gray-400 max-w-[18rem] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Counter;