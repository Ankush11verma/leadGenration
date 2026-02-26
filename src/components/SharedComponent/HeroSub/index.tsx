import React, { FC } from 'react'
import Breadcrumb from '@/components/Breadcrumb'
import { BreadcrumbLink } from '@/types/breadcrumb'

interface HeroSubProps {
  title: string
  description: string
  breadcrumbLinks: BreadcrumbLink[]
}

const HeroSub: FC<HeroSubProps> = ({ title, description, breadcrumbLinks }) => {
  return (
    <>
      <section className="relative text-center md:py-24 py-16 md:pt-44 pt-36 bg-[#0B0B0F] overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {/* Saffron soft glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#FF9933]/10 blur-[120px] rounded-full" />

          {/* Green soft glow */}
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#138808]/10 blur-[120px] rounded-full" />

          {/* Subtle grid texture */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px] opacity-10" />
        </div>

        <h2 className="
  md:text-[40px] leading-tight text-4xl font-bold
  bg-gradient-to-r from-[#FF9933] to-[#138808]
  bg-clip-text text-transparent
">
  {title}
</h2>

  <p className="md:text-xl text-lg text-white/60 font-normal max-w-3xl w-full mx-auto my-[1.875rem] sm:px-0 px-4">
    {description}
  </p>

  <Breadcrumb links={breadcrumbLinks} />

</section>
    </>
  )
}

export default HeroSub
