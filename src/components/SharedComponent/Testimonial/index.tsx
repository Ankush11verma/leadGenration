import React from 'react'
import Image from 'next/image'
import { getImgPath } from '@/utils/image'

const Testimonial = () => {
  return (
    <section className="relative bg-[#0B0B0F] py-32 overflow-hidden" id="testimonials">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-orange-500/10 blur-[120px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px] opacity-20" />

      <div className="container mx-auto max-w-5xl px-4 relative z-10">

        {/* Section Label */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center px-5 py-2 rounded-full border border-orange-500/30 bg- px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808] text-sm tracking-wide backdrop-blur-md">
            Client Success Story
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white leading-tight mb-16">
          Real Results.
          <span className="block text-transparent bg-clip-text from-[#FF9933] to-[#138808] bg-gradient-to-r">
            Measurable Growth.
          </span>
        </h2>

        {/* Glass Testimonial Card */}
        <div className="relative p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">

          {/* Decorative Quote Icon */}
          <div className="absolute -top-8 left-10 text-orange-500 text-6xl opacity-20">
            “
          </div>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed text-center max-w-3xl mx-auto">
            Within the first 30 days, we saw a significant increase in qualified inquiries. 
            The leads weren’t just numbers — they were serious prospects ready to do business. 
            Our closing rate improved dramatically, and the ROI on our marketing spend skyrocketed. 
            The team’s expertise in lead generation and funnel optimization was evident in every result.
          </p>

          {/* Divider */}
          <div className="w-16 h-[2px] bg-gradient-to-r from-orange-400 to-orange-600 mx-auto my-8" />

          {/* Client Info */}
          <div className="flex flex-col items-center gap-4">

            <div className="w-16 h-16 rounded-full border border-orange-500/30 bg-white/5 backdrop-blur-xl overflow-hidden">
              <Image
                src={getImgPath('/images/hero/hero-profile-1.jpg')}
                alt="client"
                width={64}
                height={64}
              />
            </div>

            <div className="text-center">
              <p className="text-white font-semibold">
                Rajiv Mehta
              </p>
              <p className="text-sm text-gray-400">
                Founder, Luxury Interior Studio
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Testimonial