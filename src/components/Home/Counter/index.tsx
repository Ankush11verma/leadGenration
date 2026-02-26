"use client";

import React from "react";
import { count } from "@/app/api/data";
import Image from "next/image";
import CountUp from "react-countup";
import { motion } from "framer-motion";

interface CounterProps {
  isColorMode: boolean;
}

const Counter: React.FC<CounterProps> = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0B0F] py-28 text-white">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-orange-500/10 blur-[120px]" />
      
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px] opacity-20" />

      <div className="container mx-auto max-w-6xl px-4 relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Proven Performance.
            <span className="block text-transparent bg-clip-text  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808]">
              Measurable Impact.
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Precision-built acquisition systems delivering real growth for
            high-end design professionals.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {count.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group relative p-10 rounded-3xl 
              bg-white/5 backdrop-blur-xl 
              border border-white/10 
              hover:border-orange-500/40
              transition-all duration-500 
              hover:-translate-y-3"
            >

              {/* Soft Glow on Hover */}
              <div className="absolute inset-0 rounded-3xl bg-orange-500/10 opacity-0 group-hover:opacity-100 blur-2xl transition duration-500" />

              <div className="relative flex flex-col items-center text-center gap-6">

                {/* Icon */}
                <div className="p-5 rounded-full bg-orange-500/10 border border-orange-500/20 transition duration-500 group-hover:scale-110">
                  <Image
                    src={item.icon}
                    alt="icon"
                    width={36}
                    height={36}
                    unoptimized
                  />
                </div>

                {/* Counter */}
                <span className="text-5xl font-bold text-transparent bg-clip-text  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808]">
                  <CountUp end={item.value} duration={2.5} enableScrollSpy />
                </span>

                {/* Description */}
                <p className="text-sm text-gray-400 max-w-[18rem] leading-relaxed">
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