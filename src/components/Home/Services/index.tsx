import React from 'react'
import Link from 'next/link'
import { Servicebox } from '@/app/api/data'
import Image from 'next/image'

const Services = () => {
  return (
    <section className="relative bg-[#0B0B0F] py-32 overflow-hidden" id="services">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/10 blur-[120px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px] opacity-20" />

      <div className="container mx-auto max-w-6xl px-4 relative z-10">

        {/* Section Label */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center px-5 py-2 rounded-full border border-orange-500/30  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808] text-sm tracking-wide backdrop-blur-md">
            Core Services
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white max-w-3xl mx-auto leading-tight mb-20">
          Intelligent Systems Built to
          <span className="block text-transparent bg-clip-text  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808]">
            Scale Your Client Acquisition
          </span>
        </h2>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {Servicebox.map((item, index) => (
            <div
              key={index}
              className="group relative p-10 rounded-3xl 
              bg-white/5 backdrop-blur-xl 
              border border-white/10 
              hover:border-orange-500/40
              transition-all duration-500 
              hover:-translate-y-3"
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-3xl bg-orange-500/10 opacity-0 group-hover:opacity-100 blur-2xl transition duration-500" />

              <div className="relative flex flex-col gap-6">

                {/* Icon */}
                <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 w-fit">
                  <Image
                    src={item.icon}
                    alt="service"
                    width={36}
                    height={36}
                  />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed text-sm">
                  {item.description}
                </p>

                {/* CTA */}
                <Link
                  href="#"
                  className="mt-4 inline-flex items-center gap-2 text-orange-400 font-medium transition duration-300 hover:gap-4"
                >
                  Explore Service →
                </Link>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Services