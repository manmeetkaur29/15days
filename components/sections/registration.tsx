'use client'

import { useState } from 'react'

export default function Registration() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    gender: '',
    age: '',
    weight: '',
    mobile: '',
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setError('')
  }

  const initiatePayment = async () => {
    try {
      setIsProcessing(true)
      setError('')

      // Step 1: Create Razorpay Order
      const orderResponse = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          mobile: formData.mobile,
        }),
      })

      if (!orderResponse.ok) {
        const errorData = await orderResponse.json()
        throw new Error(errorData.error || 'Failed to create order')
      }

      const orderData = await orderResponse.json()
      console.log('[v0] Order created:', orderData.orderId)

      // Step 2: Load Razorpay Checkout Script
      if (!(window as any).Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script')
          script.src = 'https://checkout.razorpay.com/v1/checkout.js'
          script.async = true

          script.onload = () => resolve()
          script.onerror = () => reject(new Error('Failed to load Razorpay SDK'))

          document.body.appendChild(script)
        })
      }

      // Step 3: Open Razorpay Checkout
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.orderId,
        name: 'KD MAAN',
        description: '15 Days Weight Loss Challenge 2.0',
        prefill: {
          name: formData.fullName,
          contact: formData.mobile,
        },
        handler: async (response: any) => {
          console.log('[v0] Payment response:', response)
          
          try {
            // Step 4: Verify Payment Signature
            const verifyResponse = await fetch('/api/razorpay/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                signature: response.razorpay_signature,
              }),
            })

            if (!verifyResponse.ok) {
              const verifyError = await verifyResponse.json()
              throw new Error(verifyError.error || 'Payment verification failed')
            }

            const verifyData = await verifyResponse.json()
            console.log('[v0] Payment verified:', verifyData)

            // Step 5: Redirect to Success Page
            window.location.href = `/payment-success?payment_id=${response.razorpay_payment_id}&order_id=${response.razorpay_order_id}`
          } catch (verifyError) {
            console.error('[v0] Verification error:', verifyError)
            const errorMsg = verifyError instanceof Error ? verifyError.message : 'Verification failed'
            window.location.href = `/payment-failure?reason=${encodeURIComponent(errorMsg)}`
          }
        },
        modal: {
          ondismiss: () => {
            console.log('[v0] Payment cancelled by user')
            setIsProcessing(false)
            setError('Payment was cancelled. Please try again.')
          },
        },
      }

      const razorpay = new (window as any).Razorpay(options)
      razorpay.open()
    } catch (err) {
      console.error('[v0] Payment initiation error:', err)
      const errorMsg = err instanceof Error ? err.message : 'Failed to initiate payment'
      setError(errorMsg)
      setIsProcessing(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    initiatePayment()
  }

  return (
    <section
      id="registration"
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-background"
    >
      <div className="max-w-2xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-14 space-y-3 sm:space-y-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-foreground">
            Claim Your Spot
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground">
            Limited slots. Register now to secure your place.
          </p>
        </div>

        {/* Registration Card */}
        <div className="bg-gradient-to-br from-card to-muted/20 border border-primary/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-xs sm:text-sm font-bold text-foreground mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-muted/50 border border-primary/20 rounded-xl sm:rounded-2xl text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs sm:text-sm font-bold text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-muted/50 border border-primary/20 rounded-xl sm:rounded-2xl text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                placeholder="Enter your email"
              />
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-xs sm:text-sm font-bold text-foreground mb-2">
                Gender
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-muted/50 border border-primary/20 rounded-xl sm:rounded-2xl text-sm sm:text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Age */}
            <div>
              <label htmlFor="age" className="block text-xs sm:text-sm font-bold text-foreground mb-2">
                Age
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="18"
                max="120"
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-muted/50 border border-primary/20 rounded-xl sm:rounded-2xl text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                placeholder="Enter age"
              />
            </div>

            {/* Current Weight */}
            <div>
              <label htmlFor="weight" className="block text-xs sm:text-sm font-bold text-foreground mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
                min="30"
                max="250"
                step="0.1"
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-muted/50 border border-primary/20 rounded-xl sm:rounded-2xl text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                placeholder="Enter weight"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label htmlFor="mobile" className="block text-xs sm:text-sm font-bold text-foreground mb-2">
                Mobile Number
              </label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-muted/50 border border-primary/20 rounded-xl sm:rounded-2xl text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                placeholder="+91 9876543210"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3 sm:py-3.5 mt-6 sm:mt-8 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground font-bold text-base sm:text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300 ease-out active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isProcessing ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </form>

          {/* Note */}
          <p className="text-center text-xs sm:text-sm text-muted-foreground mt-4 sm:mt-5">
            Secure registration. Your information is safe with us.
          </p>
        </div>
      </div>
    </section>
  )
}
