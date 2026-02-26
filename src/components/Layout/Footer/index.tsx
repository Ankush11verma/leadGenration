import React, { FC } from 'react'
import Link from 'next/link'

const Footer: FC = () => {
  return (
    <footer className="relative z-10 px-6 bg-[#0B0B0F] text-white overflow-hidden">

      {/* Animated Background Layer */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        {/* Saffron Glow */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px]
          bg-[#FF9933]/20 rounded-full blur-[120px]
          animate-blob-slow" />

        {/* Green Glow */}
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px]
          bg-[#138808]/20 rounded-full blur-[120px]
          animate-blob-slower" />

        {/* Dark Overlay Blend */}
        <div className="absolute inset-0 bg-gradient-to-br 
          from-[#0B0B0F] via-[#0B0B0F]/95 to-[#0B0B0F]" />
      </div>

      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 w-full h-[2px]
        bg-gradient-to-r from-[#FF9933] via-transparent to-[#138808]" />

      <div className="container mx-auto max-w-6xl px-4 relative">

        <div className="grid md:grid-cols-12 grid-cols-1 gap-10 py-20">

          {/* CTA Section */}
          <div className="md:col-span-4 text-center md:text-left">
            <h2 className="text-[42px] leading-tight font-bold tracking-tight mb-6">
              Ready to Elevate Your Pipeline?
            </h2>

            <Link
              href="#"
              className="
                inline-block px-10 py-3 rounded-xl
                bg-gradient-to-r from-[#FF9933] to-[#138808]
                font-semibold
                transition-all duration-300
                hover:scale-105
                hover:shadow-[0_15px_40px_rgba(255,153,51,0.25)]
              "
            >
              Get Started
            </Link>
          </div>

          {/* Support Section */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <span className="text-xl font-semibold mb-6">Support</span>

            <div className="mb-5 text-center md:text-left">
              <p className="text-white/70 text-sm">Phone</p>
              <Link
                href="tel:+917876619889"
                className="text-lg hover:text-[#FF9933] transition-all"
              >
                +91 7876619889
              </Link>
            </div>

            <div className="text-center md:text-left">
              <p className="text-white/70 text-sm">Email</p>
              <Link
                href="mailto:info@leadmantra.com"
                className="text-lg hover:text-[#FF9933] transition-all"
              >
                info@leadmantra.com
              </Link>
            </div>

            {/* Social Icons */}
            <ul className="flex gap-5 mt-8">
              {['facebook', 'twitter', 'linkedin'].map((item, i) => (
                <li
                  key={i}
                  className="transition-all duration-300 hover:-translate-y-1"
                >
                  <Link href="#">
                    <div className="
                      w-10 h-10 flex items-center justify-center
                      rounded-full bg-white/5 backdrop-blur-md
                      border border-white/10
                      hover:bg-gradient-to-br 
                      hover:from-[#FF9933]/40 
                      hover:to-[#138808]/40
                      transition-all
                    ">
                      <span className="text-white/60 hover:text-white text-sm uppercase">
                        {item[0]}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 text-center md:text-left">
            <span className="text-2xl font-semibold mb-4 inline-block">
              Subscribe Newsletter
            </span>

            <p className="text-white/60 mb-8">
              Stay updated with the latest trends and product insights.
            </p>

            <form className="flex rounded-xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  flex-1 px-5 py-4 bg-transparent
                  outline-none text-white
                  placeholder:text-white/50
                "
              />

              <button
                type="submit"
                className="
                  px-5 py-4
                  bg-gradient-to-r from-[#FF9933] to-[#138808]
                  font-semibold
                  transition-all duration-300
                  hover:opacity-90
                "
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 pb-10 text-center">

          <ul className="flex justify-center gap-8 mb-6 text-white/60">
            {[
              { name: 'About', link: '/#about' },
              { name: 'Services', link: '/#services' },
              { name: 'Portfolio', link: '/portfolio' },
              { name: 'Contact', link: '/contact' }
            ].map((item, i) => (
              <li key={i}>
                <Link
                  href={item.link}
                  className="
                    relative
                    hover:text-[#FF9933]
                    transition-all duration-300
                    after:absolute after:left-0 after:-bottom-1
                    after:h-[1px] after:w-0
                    after:bg-gradient-to-r 
                    after:from-[#FF9933] 
                    after:to-[#138808]
                    after:transition-all after:duration-300
                    hover:after:w-full
                  "
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} All rights reserved. Made by{' '}
            <Link
              href="https://leadmantra.com/"
              target="_blank"
              className="hover:text-[#FF9933] transition-all"
            >
              Lead Mantra
            </Link>
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer