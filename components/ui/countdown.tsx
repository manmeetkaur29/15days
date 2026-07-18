'use client'

import { useState, useEffect } from 'react'

interface CountdownProps {
  targetDate: string // Format: YYYY-MM-DD
  targetTime: string // Format: HH:MM
  timezone: string // e.g., Asia/Kolkata
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  isComplete: boolean
}

export function Countdown({ targetDate, targetTime, timezone }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isComplete: false,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const [year, month, day] = targetDate.split('-').map(Number)
      const [hours, minutes] = targetTime.split(':').map(Number)

      // Create date in target timezone
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })

      const now = new Date()
      const target = new Date(year, month - 1, day, hours, minutes, 0)

      const diff = target.getTime() - now.getTime()

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isComplete: true,
        })
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const remainingAfterDays = diff % (1000 * 60 * 60 * 24)
      const hoursVal = Math.floor(remainingAfterDays / (1000 * 60 * 60))
      const remainingAfterHours = remainingAfterDays % (1000 * 60 * 60)
      const minutesVal = Math.floor(remainingAfterHours / (1000 * 60))
      const secondsVal = Math.floor((remainingAfterHours % (1000 * 60)) / 1000)

      setTimeLeft({
        days,
        hours: hoursVal,
        minutes: minutesVal,
        seconds: secondsVal,
        isComplete: false,
      })
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [targetDate, targetTime, timezone])

  if (timeLeft.isComplete) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center space-y-4">
          <h4 className="text-4xl lg:text-5xl font-black text-primary">
            Challenge Has Started
          </h4>
          <p className="text-muted-foreground text-lg">
            Welcome to your transformation journey!
          </p>
        </div>
      </div>
    )
  }

  const TimeUnit = ({
    value,
    label,
  }: {
    value: number
    label: string
  }) => (
    <div className="flex flex-col items-center gap-2 sm:gap-3">
      <div className="relative w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
        <div className="absolute inset-0 bg-gradient-to-br from-muted to-card border border-primary/30 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-2xl sm:text-4xl lg:text-5xl font-black text-primary drop-shadow-sm">
            {String(value).padStart(2, '0')}
          </span>
        </div>
      </div>
      <span className="text-xs sm:text-sm lg:text-base font-bold text-primary/80 uppercase tracking-wider">
        {label}
      </span>
    </div>
  )

  return (
    <div className="flex justify-center items-center gap-2 sm:gap-4 lg:gap-6 flex-wrap px-2">
      <TimeUnit value={timeLeft.days} label="Days" />
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  )
}
