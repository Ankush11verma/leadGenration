'use client'
import { getImgPath } from '@/utils/image'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className='relative md:pt-44 pt-28 bg-white  dark:bg-darklight bg-cover text-white'>
      <div className='container mx-auto max-w-6xl px-4 grid grid-cols-12 gap-4 relative z-10'>
        <div className='md:col-span-6 col-span-12 p-4 md:px-4 px-0 space-y-4 flex flex-col items-start justify-center' data-aos='fade-right' data-aos-delay='200'data-aos-duration='1000'>
          <div className="w-full overflow-hidden relative z-20">
            <div className="flex whitespace-nowrap animate-marquee">
              {/* First Set */}
              <span className="mx-8 text-[#F97316] font-semibold text-lg">
                Integrity first. Results always.
              </span>
              <span className="mx-8 text-[#F97316] font-semibold text-lg">
                Attention captured. Conversions maximized.
              </span>
              <span className="mx-8 text-[#F97316] font-semibold text-lg">
                Traffic engineered. Pipelines filled.
              </span>

              {/* Duplicate Set for smooth infinite scroll */}
              <span className="mx-8 text-[#F97316] font-semibold text-lg">
                Integrity first. Results always.
              </span>
              <span className="mx-8 text-[#F97316] font-semibold text-lg">
                Attention captured. Conversions maximized.
              </span>
              <span className="mx-8 text-[#F97316] font-semibold text-lg">
                Traffic engineered. Pipelines filled.
              </span>
            </div>
          </div>
          <h1 className='text-midnight_text font-bold dark:text-white text-4xl  md:text-5xl md:leading-[1.15]'>
            Stop Chasing Leads. Start Closing Deals.
          </h1>
          <p className="font-inter text-base md:text-lg leading-relaxed text-gray-600 dark:text-white/70 max-w-xl">
  Vayu Mantra is a performance-driven lead generation agency dedicated to helping ambitious businesses unlock predictable growth. We combine data, strategy, and precision marketing to attract high-intent prospects and convert them into qualified opportunities. Our approach goes beyond traffic and vanity metrics — we focus on building scalable systems that generate consistent leads, stronger pipelines, and measurable revenue impact. With Vayu Mantra, growth isn’t left to chance; it’s engineered for results.
</p>
          <a
            href='#learn-more'
            className='px-9 py-3 rounded-lg  bg-[#F97316]  hover:bg-[#EA580C]  text-white  font-semibold  transition-all duration-300  hover:shadow-xl hover:shadow-orange-500/30'>
            Get Started
          </a>
          <div className='flex items-center mt-12 gap-4'>
            <div className='flex items-center'>
              <Image
                src={getImgPath('/images/hero/hero-profile-1.jpg')}
                alt='hero-image'
                width={40}
                height={40}
                quality={100}
                className='w-10! h-10! rounded-full border border-solid border-white -ml-0'
              />
              <Image
                src={getImgPath('/images/hero/hero-profile-2.jpg')}
                alt='hero-image'
                width={40}
                height={40}
                quality={100}
                className='w-10! h-10! rounded-full border border-solid border-white -ml-3'
              />
              <Image
                src={getImgPath('/images/hero/hero-profile-3.jpg')}
                alt='hero-image'
                width={40}
                height={40}
                quality={100}
                className='w-10! h-10! rounded-full border border-solid border-white -ml-3'
              />
            </div>
            <div>
              <p className='text-sm font-normal text-grey max-w-56'>
                Need help?{' '}
                <Link href='#' className='text-primary hover:text-blue-700'>
                  Contact our experts
                </Link>{' '}
                Tell us about your project
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 col-span-12 relative before:absolute before:content-[''] before:bg-[url('/images/hero/line-leyar.svg')] before:bg-no-repeat before:left-1/2 before:top-0 before:h-24 before:w-52 before:-z-10 before:translate-x-70% before:-translate-y-40% lg:before:inline-block before:hidden after:absolute after:content-[''] after:bg-[url('/images/hero/round-leyar.svg')] after:bg-no-repeat xl:after:inline-block after:hidden after:left-0 after:bottom-0 after:h-6.25 after:w-6.25 after:-z-10 after:-translate-x-1/2 after:translate-y-1/2">
          <Image
            src={getImgPath('/images/hero/hero-image.png')}
            alt='hero-image'
            width={350}
            height={150}
            quality={100}
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
