'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

function PaymentSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [redirectCountdown, setRedirectCountdown] = useState(3)

  const paymentId = searchParams.get('payment_id')
  const orderId = searchParams.get('order_id')
  const whatsappLink = process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_LINK

  useEffect(() => {
    // Log payment details for future Supabase integration
    console.log('[v0] Payment Success Details:', {
      paymentId,
      orderId,
      timestamp: new Date().toISOString(),
    })

    // Start countdown for automatic redirect
    const timer = setTimeout(() => {
      setIsRedirecting(true)
      if (whatsappLink) {
        window.location.href = whatsappLink
      }
    }, 3000)

    const countdownTimer = setInterval(() => {
      setRedirectCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownTimer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      clearTimeout(timer)
      clearInterval(countdownTimer)
    }
  }, [paymentId, orderId, whatsappLink])

  const handleJoinCommunity = () => {
    if (whatsappLink) {
      window.open(whatsappLink, '_blank')
    }
  }

  const handleBackToHome = () => {
    router.push('/')
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-card border border-primary/20 rounded-2xl sm:rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-6">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary to-amber-500 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-primary-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          {/* Success Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black text-foreground">
              Payment Successful!
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Your registration for the 15 Days Weight Loss Challenge 2.0 is confirmed.
            </p>
          </div>

          {/* Payment Details */}
          {paymentId && (
            <div className="bg-muted/30 border border-primary/10 rounded-xl p-4 text-left space-y-2">
              <p className="text-xs sm:text-sm text-muted-foreground">
                <span className="font-semibold">Payment ID:</span>{' '}
                <span className="text-foreground font-mono break-all">{paymentId}</span>
              </p>
              {orderId && (
                <p className="text-xs sm:text-sm text-muted-foreground">
                  <span className="font-semibold">Order ID:</span>{' '}
                  <span className="text-foreground font-mono break-all">{orderId}</span>
                </p>
              )}
            </div>
          )}

          {/* WhatsApp Community Section */}
          <div className="border-t border-primary/10 pt-6 space-y-4">
            <p className="text-sm sm:text-base text-muted-foreground">
              Join our WhatsApp community to stay updated and connect with other participants.
            </p>

            {/* Redirect Countdown */}
            {!isRedirecting && (
              <p className="text-xs sm:text-sm text-primary font-semibold">
                Redirecting in {redirectCountdown} seconds...
              </p>
            )}

            {/* Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleJoinCommunity}
                className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground font-bold text-sm sm:text-base rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300 ease-out active:scale-95"
              >
                Join WhatsApp Community
              </button>

              <button
                onClick={handleBackToHome}
                className="w-full py-3 sm:py-3.5 bg-muted/50 border border-primary/20 text-foreground font-semibold text-sm sm:text-base rounded-full hover:bg-muted transition-all duration-300"
              >
                Back to Home
              </button>
            </div>
          </div>

          {/* Note */}
          <p className="text-xs text-muted-foreground text-center">
            A confirmation email will be sent to your registered mobile number.
          </p>
        </div>
      </div>
    </main>
  )
}

export default function PaymentSuccess() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  )
}
