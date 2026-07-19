'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Countdown } from '@/components/ui/countdown'

export default function Hero() {
  const [isScrolling, setIsScrolling] = useState(false)

  const handleJoinClick = () => {
    const registrationSection = document.getElementById('registration')
    registrationSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleMouseDown = () => setIsScrolling(true)
  const handleMouseUp = () => setIsScrolling(false)
  const handleMouseLeave = () => setIsScrolling(false)

  return (
    <section className="relative bg-background overflow-hidden">
      {/* Background layers for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/10 via-background to-background pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[90vh] lg:min-h-screen">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6 sm:space-y-7">
            {/* Logo and Badge */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative w-32 sm:w-40 lg:w-48 h-auto">
                <Image
                  src="/kdmaan-batch-logo.png"
                  alt="KD MAAN Batch 2.0"
                  width={400}
                  height={80}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight lg:tracking-tighter text-foreground leading-tight lg:leading-tight">
              15 Days<br />Weight Loss<br />Challenge
            </h2>

            {/* Motivational Copy */}
            <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
              Transform your body, elevate your mindset, and unlock the strongest version of yourself.
            </p>

            {/* Info Chips - Compact */}
            <div className="space-y-2.5 sm:space-y-3 pt-2">
              <div className="flex items-center gap-2 sm:gap-3 text-foreground text-sm sm:text-base">
                <span className="text-lg sm:text-xl">📅</span>
                <span className="font-semibold">1 Aug – 15 Aug</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-foreground text-sm sm:text-base">
                <span className="text-lg sm:text-xl">⏰</span>
                <span className="font-semibold">5:15 AM IST Daily</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-foreground text-sm sm:text-base">
                <span className="text-lg sm:text-xl">💰</span>
                <span className="font-semibold">₹599</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">🥗</span>
                <span>Daily Diet Plans</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4 sm:pt-6">
              <button
                onClick={handleJoinClick}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
                className="w-full lg:w-fit px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground font-bold text-base sm:text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300 ease-out active:scale-95"
              >
                JOIN NOW
              </button>
            </div>
          </div>

          {/* Right Content - Coach Image */}
          <div className="relative h-72 sm:h-96 lg:h-full lg:absolute lg:right-0 lg:top-0 lg:w-1/2">
            <Image
              src="/coach.jpg"
              alt="KD MAAN - Fitness Coach"
              fill
              className="object-cover object-center"
              priority
            />
            {/* Premium gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-background" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </div>

      {/* Countdown Timer - Seamless transition */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 border-t border-primary/10">
        <div className="text-center space-y-8 sm:space-y-10">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground">
            Challenge Starts In
          </h3>
          <Countdown targetDate="2026-08-01" targetTime="05:15" timezone="Asia/Kolkata" />
        </div>
      </div>
    </section>
  )
}
