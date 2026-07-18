'use client'

import { useEffect, useState } from 'react'

export default function LimitedSeats() {
  const [seatsLeft, setSeatsLeft] = useState(10)
  const totalSeats = 100
  const percentageUsed = ((totalSeats - seatsLeft) / totalSeats) * 100

  // Animate seats counting down (optional - for demonstration)
  useEffect(() => {
    // Simulate real-time seat reservations
    const interval = setInterval(() => {
      setSeatsLeft((prev) => (prev > 2 ? prev - 1 : 10))
    }, 45000) // Update every 45 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-8 sm:py-12 px-4 sm:px-6 bg-gradient-to-r from-primary/20 via-background to-primary/20 border-y border-primary/30">
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          {/* Attention-grabbing pulse effect */}
          <div className="absolute inset-0 animate-pulse rounded-2xl bg-primary/10 blur-2xl" />

          {/* Main content */}
          <div className="relative space-y-4 sm:space-y-6">
            {/* Urgency badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/20 border border-primary/50 rounded-full backdrop-blur-sm">
                <span className="inline-block w-2 sm:w-2.5 h-2 sm:h-2.5 bg-primary rounded-full animate-pulse" />
                <span className="text-xs sm:text-sm font-bold text-primary uppercase tracking-wider">
                  Hurry! Limited Availability
                </span>
              </div>
            </div>

            {/* Main message */}
            <div className="text-center space-y-2 sm:space-y-3">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
                Only{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400 animate-pulse">
                  {seatsLeft} Seats Left
                </span>
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
                Join hundreds of transformers. Don&apos;t miss out on this life-changing challenge.
              </p>
            </div>

            {/* Progress bar */}
            <div className="max-w-md mx-auto space-y-3">
              <div className="relative h-2 sm:h-3 bg-muted rounded-full overflow-hidden border border-primary/20">
                <div
                  className="h-full bg-gradient-to-r from-primary to-amber-400 transition-all duration-500 ease-out shadow-lg shadow-primary/50"
                  style={{ width: `${percentageUsed}%` }}
                />
              </div>
              <div className="flex justify-between text-xs sm:text-sm text-muted-foreground">
                <span>{totalSeats - seatsLeft} Registered</span>
                <span>{seatsLeft} Remaining</span>
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-sm mx-auto pt-2 sm:pt-4">
              <div className="bg-card/50 border border-primary/20 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
                <div className="text-lg sm:text-2xl font-black text-primary">{seatsLeft}</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">Spots</div>
              </div>
              <div className="bg-card/50 border border-primary/20 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
                <div className="text-lg sm:text-2xl font-black text-primary">{Math.round(percentageUsed)}%</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">Filled</div>
              </div>
              <div className="bg-card/50 border border-primary/20 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
                <div className="text-lg sm:text-2xl font-black text-primary">Fast</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">Moving</div>
              </div>
            </div>

            {/* CTA hint */}
            <div className="text-center pt-2 sm:pt-4">
              <a
                href="#registration"
                className="inline-block text-xs sm:text-sm font-bold text-primary hover:text-amber-400 transition-colors"
              >
                ↓ Register now before they run out
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
