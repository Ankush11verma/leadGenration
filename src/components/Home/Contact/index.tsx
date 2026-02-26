import React from 'react'
import Image from 'next/image'
import { getImgPath } from '@/utils/image'

const Contactform = () => {
  return (
    <section className="bg-[#0B0B0F] py-24">
      <div className="container mx-auto max-w-6xl px-4">

        <div className="grid md:grid-cols-12 grid-cols-1 md:gap-16 gap-12 items-center">

          {/* LEFT SIDE */}
          <div className="md:col-span-6">

            <div className="flex gap-3 items-center mb-6">
              <span className="w-3 h-3 rounded-full bg-[#FF9933]" />
              <span className="text-sm tracking-wider uppercase text-[#14532D]/70">
                Build Everything
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-[#0B3D2E] mb-10">
              Start Attracting <span className="from-[#FF9933] to-[#138808] bg-gradient-to-r bg-clip-text text-transparent">High-Intent</span> Clients Today.
            </h2>

            <div className="grid grid-cols-2 gap-8 pb-12 border-b border-gray-200">
              <div>
                <span className="text-gray-500 text-sm">Phone</span>
                <p className="text-lg mt-1 text-[#0B3D2E]">
                  +91 7876619889
                </p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Email</span>
                <p className="text-lg mt-1 text-[#0B3D2E]">
                  info@leadmantra.com
                </p>
              </div>
            </div>

            <div className="pt-12">
              <p className="text-gray-500 pb-6 text-sm uppercase tracking-wider">
                Trusted by
              </p>

              <div className="flex items-center flex-wrap gap-10 opacity-80">
                <Image src={getImgPath('/images/contact/google-pay.png')} alt="Google-pay" width={100} height={20} />
                <Image src={getImgPath('/images/contact/play-juction.png')} alt="play-juction" width={100} height={20} />
                <Image src={getImgPath('/images/contact/stripe.png')} alt="stripe" width={100} height={20} />
                <Image src={getImgPath('/images/contact/wise.png')} alt="wise" width={100} height={20} />
              </div>
            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="md:col-span-6">
            <div className="
              bg-white
              rounded-2xl
              shadow-[0_25px_60px_rgba(0,0,0,0.08)]
              p-10
              border border-gray-200
            ">

              <h2 className="text-2xl font-bold text-[#0B3D2E] mb-6">
                Start the Project
              </h2>

              <form className="flex flex-col gap-5">

                <div className="flex gap-4">
                  <input type="text" placeholder="First name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#FF9933] focus:ring-2 focus:ring-[#FF9933]/20 outline-none transition-all" />
                  <input type="text" placeholder="Last name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#FF9933] focus:ring-2 focus:ring-[#FF9933]/20 outline-none transition-all" />
                </div>

                <input type="email" placeholder="youremail@website.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#FF9933] focus:ring-2 focus:ring-[#FF9933]/20 outline-none transition-all" />

                <input type="text" placeholder="Country"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#FF9933] focus:ring-2 focus:ring-[#FF9933]/20 outline-none transition-all" />

                <textarea placeholder="Let us know about your project"
                  className="w-full h-36 px-4 py-3 border border-gray-200 rounded-xl focus:border-[#FF9933] focus:ring-2 focus:ring-[#FF9933]/20 outline-none transition-all" />

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <input type="checkbox" className="accent-[#FF9933] w-4 h-4" />
                  <span>
                    I agree to the <span className="text-[#FF9933] cursor-pointer">Terms & Conditions</span>
                  </span>
                </div>

                <button
                  type="submit"
                  className="
                    w-full
                    py-4
                    rounded-xl
                    bg-gradient-to-r from-[#FF9933] to-[#138808]
                    text-white
                    font-semibold
                    transition-all duration-300
                    hover:scale-[1.02]
                    hover:shadow-[0_15px_40px_rgba(249,115,22,0.35)]
                  "
                >
                  Submit Inquiry
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contactform