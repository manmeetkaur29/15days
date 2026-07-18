'use client'

import { Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

function PaymentFailureContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const reason = searchParams.get('reason') || 'Your payment could not be processed'
  const errorCode = searchParams.get('error_code')

  const handleRetry = () => {
    router.push('/#registration')
  }

  const handleBackToHome = () => {
    router.push('/')
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-card border border-primary/20 rounded-2xl sm:rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-6">
          {/* Error Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
          </div>

          {/* Error Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black text-foreground">
              Payment Failed
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              {reason}
            </p>
          </div>

          {/* Error Details */}
          {errorCode && (
            <div className="bg-muted/30 border border-red-500/20 rounded-xl p-4">
              <p className="text-xs sm:text-sm text-muted-foreground">
                <span className="font-semibold">Error Code:</span>{' '}
                <span className="text-foreground font-mono">{errorCode}</span>
              </p>
            </div>
          )}

          {/* Help Text */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
            <p className="text-xs sm:text-sm text-foreground">
              <span className="font-semibold">Please ensure:</span>
              <ul className="list-disc list-inside mt-2 text-muted-foreground space-y-1">
                <li>Your card/wallet has sufficient balance</li>
                <li>All payment details are correct</li>
                <li>You have a stable internet connection</li>
              </ul>
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-3 pt-4">
            <button
              onClick={handleRetry}
              className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground font-bold text-sm sm:text-base rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300 ease-out active:scale-95"
            >
              Try Again
            </button>

            <button
              onClick={handleBackToHome}
              className="w-full py-3 sm:py-3.5 bg-muted/50 border border-primary/20 text-foreground font-semibold text-sm sm:text-base rounded-full hover:bg-muted transition-all duration-300"
            >
              Back to Home
            </button>
          </div>

          {/* Support Note */}
          <p className="text-xs text-muted-foreground">
            If you continue to face issues, please contact our support team via WhatsApp.
          </p>
        </div>
      </div>
    </main>
  )
}

export default function PaymentFailure() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>}>
      <PaymentFailureContent />
    </Suspense>
  )
}
