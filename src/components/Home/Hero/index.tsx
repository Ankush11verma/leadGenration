'use client'
import { getImgPath } from '@/utils/image'
import Image from 'next/image'

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0B0F] text-white md:pt-48 pt-32">

      {/* Gradient Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/10 blur-[120px]"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-600/10 blur-[100px]"></div>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px] opacity-20"></div>

      <div className="container mx-auto max-w-6xl px-4 grid grid-cols-12 gap-10 relative z-10">

        {/* LEFT */}
        <div className="md:col-span-6 col-span-12 flex flex-col justify-center space-y-8">

          {/* Premium Badge */}
          <div className="inline-flex items-center px-5 py-2 rounded-full border border-orange-500/30  px-5 py-4 bg-gradient-to-r from-[#FF9933] to-[#138808] text-sm tracking-wide backdrop-blur-md w-fit">
            AI-Powered Lead Systems for Design Professionals
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.05]">
            Engineered Lead Flow.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] to-[#138808]">
              Designed for Growth.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
            We build intelligent, high-performance acquisition systems that deliver consistent, ready-to-start clients for interior designers and architects — without chasing, cold outreach, or uncertainty.
          </p>

          {/* CTA */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#138808] hover:opacity-90 font-semibold transition-all duration-300 shadow-lg shadow-orange-500/20 hover:-translate-y-1"
            >
              Book Private Strategy Call
            </a>

            <span className="text-sm text-gray-500">
              Limited onboarding slots
            </span>
          </div>

        </div>

        {/* RIGHT */}
        <div className="md:col-span-6 col-span-12 flex items-center justify-center">

          <div className="relative p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">

            {/* Floating Metric Card */}
            <div className="absolute -top-6 -left-6 bg-[#111118] border border-orange-500/30 px-4 py-3 rounded-xl text-sm font-semibold text-orange-400 shadow-lg">
              +327% Qualified Leads
            </div>

            <Image
              src={getImgPath('/images/hero/hero-image.png')}
              alt="hero"
              width={500}
              height={500}
              className="rounded-2xl"
            />

            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-3 rounded-xl text-sm font-semibold shadow-lg">
              30–50 Clients / Month
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero