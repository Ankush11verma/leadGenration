'use client'
import React from 'react'
import Image from 'next/image'
import { getImgPath } from '@/utils/image'

const leadStats = [
  { title: "Leads Generated", value: "3,248+" },
  { title: "Average Conversion Rate", value: "7.5%" },
  { title: "Cost Per Lead", value: "₹120" },
  { title: "Average ROI", value: "3.2X" },
];

const Progresswork = () => {
  return (
    <section className="relative bg-[#0B0B0F] py-32 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-orange-500/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[300px] bg-orange-600/10 blur-[100px]" />

      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px] opacity-20" />

      <div className='container mx-auto max-w-6xl px-4 relative z-10'>

        <div className='grid md:grid-cols-12 items-center gap-12'>

          {/* LEFT IMAGE */}
          <div className='md:col-span-6 hidden md:block'>
            <div className="relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
              <Image
                src={getImgPath('/images/work-progress/progress-work.png')}
                alt='progress'
                width={500}
                height={500}
                className="rounded-2xl"
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className='md:col-span-6 space-y-8'>

            {/* Small Label */}
            <div className="inline-flex items-center px-5 py-2 rounded-full border border-orange-500/30  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808] text-sm tracking-wide backdrop-blur-md w-fit">
              Performance Metrics
            </div>

            {/* Heading */}
            <h2 className='text-4xl md:text-5xl font-bold text-white leading-tight'>
              Precision-Driven Growth.
              <span className="block text-transparent bg-clip-text  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808]">
                Proven by Numbers.
              </span>
            </h2>

            <p className='text-gray-400 text-lg leading-relaxed max-w-xl'>
              Every campaign is engineered for measurable performance. 
              Transparent metrics. Real ROI. Predictable lead flow.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8 pt-6">
              {leadStats.map((item, index) => (
                <div
                  key={index}
                  className="group relative p-8 rounded-2xl 
                  bg-white/5 backdrop-blur-xl 
                  border border-white/10 
                  hover:border-orange-500/40
                  transition-all duration-500 hover:-translate-y-2"
                >

                  {/* Hover Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-orange-500/10 opacity-0 group-hover:opacity-100 blur-2xl transition duration-500" />

                  <div className="relative">
                    <h3 className="text-3xl font-bold text-transparent bg-clip-text  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808] mb-2">
                      {item.value}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {item.title}
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Progresswork