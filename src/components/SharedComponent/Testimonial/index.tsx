import React from 'react'
import Image from 'next/image'
import { getImgPath } from '@/utils/image'

const Testimonial = () => {
  return (
    <section
      className='scroll-mt-24 bg-section dark:bg-darklight border-none'
      id='testimonials'>
      <div className='container mx-auto max-w-6xl px-4'>
        <div>
          <Image
            src={getImgPath('/images/testimonial/vector-smart.png')}
            alt='logo'
            width={150}
            height={0}
            quality={100}
            className='w_f w-94! h-52! m-auto'
          />
          <div className='pt-16 pb-28'>
            <p className='font-medium md:text-xl text-base text-midnight_text dark:text-white text-center max-w-3xl mx-auto'>
              Within the first 30 days, we saw a significant increase in qualified inquiries. The leads weren’t just numbers — they were serious prospects ready to do business. Our closing rate improved dramatically as we were engaging with higher-quality leads, and the ROI on our marketing spend skyrocketed. The team’s expertise in lead generation and funnel optimization was evident in the results we achieved together.
            </p>
          </div>
          {/* <div className='text-center'>
            <strong className='text-lg font-bold text-midnight_text dark:text-primary'>
              Jonathan Diesel
            </strong>
            <p className='text-base text-gray dark:text-white/50 '>
              Happy Customer, Apple inc
            </p>
          </div> */}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
