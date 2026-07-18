'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/sections/hero'
import LimitedSeats from '@/components/sections/limited-seats'
import Registration from '@/components/sections/registration'
import ReviewVideo from '@/components/sections/review-video'
import Footer from '@/components/sections/footer'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="bg-background">
      <Hero />
      <LimitedSeats />
      <Registration />
      <ReviewVideo />
      <Footer />
    </main>
  )
}
